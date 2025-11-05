// 评分权重配置
const scoreWeights = {
    // 基本概况
    resident_population: 5,
    income: 5,
    
    // 环境整治 - 三清理
    lane_problems: 3,
    surrounding_problems: 3,
    ditch_problems: 3,
    
    // 环境整治 - 四整治
    garbage_problems: 3,
    sewage: 6,
    toilet_problems: 3,
    wire_problems: 3,
    
    // 村庄宜居
    planning: 4,
    house_control: 4,
    house_style: 4,
    greening: 4,
    resource_protection: 4,
    
    // 服务配套
    road: 4,
    water: 4,
    power: 2,
    
    // 文明乡风
    village_rules: 3,
    culture_space: 4,
    
    // 乡村治理
    three_public: 2,
    disaster_facility: 2,
    
    // 产业发展
    industry: 10,
    resource_activation: 5,
    industry_service: 10
};

// 存储上传的图片
const uploadedImages = {
    // 环境整治
    lane: [],
    surrounding: [],
    ditch: [],
    garbage: [],
    sewage: [],
    toilet: [],
    wire: [],
    
    // 村庄宜居
    planning: [],
    house_control: [],
    house_style: [],
    greening: [],
    resource: [],
    
    // 服务配套
    road: [],
    water: [],
    power: [],
    
    // 文明乡风
    village_rules: [],
    culture_space: [],
    
    // 乡村治理
    three_public: [],
    disaster: [],
    
    // 产业发展
    industry: [],
    resource_activation: [],
    industry_service: []
};

// 评分计算函数
function calculateResidentPopulationScore(residentPop, householdPop) {
    return residentPop >= householdPop ? 5 : 0;
}

function calculateIncomeScore(income) {
    if (income >= 20) return 5;
    if (income >= 17) return 3;
    return 0;
}

function calculateProblemScore(problemCount, fullScore, threshold) {
    if (problemCount === 0) return fullScore;
    if (problemCount <= threshold) return 1;
    return 0;
}

function calculateSewageScore(facilityNormal, threeBasic, blackWater) {
    if (facilityNormal && !blackWater) return 6;
    if (facilityNormal && threeBasic && blackWater) return 3;
    if (!facilityNormal && blackWater) return 0;
    return 0;
}

function calculatePlanningScore(plansCount) {
    if (plansCount === 3) return 4;
    if (plansCount === 2) return 2;
    if (plansCount === 1) return 1;
    return 0;
}

function calculateHouseControlScore(fivePublic, fiveOnsite, constructionSign) {
    if (fivePublic && fiveOnsite && constructionSign) return 4;
    if (fivePublic && fiveOnsite) return 2;
    return 0;
}

function calculateHouseStyleScore(improvementRate) {
    if (improvementRate >= 80) return 4;
    if (improvementRate > 50) return 2;
    return 0;
}

function calculateIndustryScore(industryLevel) {
    if (industryLevel === "成熟") return 10;
    if (industryLevel === "发展中") return 8;
    if (industryLevel === "计划中") return 5;
    return 0;
}

function calculateResourceScore(utilizationLevel) {
    if (utilizationLevel === "成熟") return 5;
    if (utilizationLevel === "进行中") return 3;
    return 0;
}

function calculateServiceScore(coverageCount) {
    if (coverageCount === 3) return 10;
    if (coverageCount === 2) return 5;
    if (coverageCount === 1) return 3;
    return 0;
}

// 计算总分
function calculateTotalScore() {
    const formData = new FormData(document.getElementById('scoringForm'));
    const data = Object.fromEntries(formData.entries());
    
    // 转换数据类型
    data.natural_villages = parseInt(data.natural_villages);
    data.villager_groups = parseInt(data.villager_groups);
    data.area = parseFloat(data.area);
    data.household_pop = parseInt(data.household_pop);
    data.resident_pop = parseInt(data.resident_pop);
    data.income = parseFloat(data.income);
    data.lane_problems = parseInt(data.lane_problems);
    data.surrounding_problems = parseInt(data.surrounding_problems);
    data.ditch_problems = parseInt(data.ditch_problems);
    data.garbage_problems = parseInt(data.garbage_problems);
    data.sewage_facility = data.sewage_facility === 'true';
    data.sewage_three_basic = data.sewage_three_basic === 'true';
    data.sewage_black_water = data.sewage_black_water === 'true';
    data.toilet_problems = parseInt(data.toilet_problems);
    data.wire_problems = parseInt(data.wire_problems);
    data.planning_count = parseInt(data.planning_count);
    data.house_control_public = data.house_control_public === 'true';
    data.house_control_onsite = data.house_control_onsite === 'true';
    data.house_control_sign = data.house_control_sign === 'true';
    data.house_style_rate = parseInt(data.house_style_rate);
    data.greening_problems = parseInt(data.greening_problems);
    data.resource_problems = parseInt(data.resource_problems);
    data.road_problems = parseInt(data.road_problems);
    data.water_problems = parseInt(data.water_problems);
    data.power_stable = data.power_stable === 'true';
    data.charging_pile = data.charging_pile === 'true';
    data.village_rules = data.village_rules === 'true';
    data.culture_space_problems = parseInt(data.culture_space_problems);
    data.three_public = data.three_public === 'true';
    data.disaster_facility = data.disaster_facility === 'true';
    data.service_coverage = parseInt(data.service_coverage);
    
    // 计算各项得分
    const scores = {
        // 基本概况
        resident_population: calculateResidentPopulationScore(data.resident_pop, data.household_pop),
        income: calculateIncomeScore(data.income),
        
        // 环境整治 - 三清理
        lane_problems: calculateProblemScore(data.lane_problems, 3, 5),
        surrounding_problems: calculateProblemScore(data.surrounding_problems, 3, 5),
        ditch_problems: calculateProblemScore(data.ditch_problems, 3, 5),
        
        // 环境整治 - 四整治
        garbage_problems: calculateProblemScore(data.garbage_problems, 3, 3),
        sewage: calculateSewageScore(data.sewage_facility, data.sewage_three_basic, data.sewage_black_water),
        toilet_problems: calculateProblemScore(data.toilet_problems, 3, 2),
        wire_problems: calculateProblemScore(data.wire_problems, 3, 5),
        
        // 村庄宜居
        planning: calculatePlanningScore(data.planning_count),
        house_control: calculateHouseControlScore(data.house_control_public, data.house_control_onsite, data.house_control_sign),
        house_style: calculateHouseStyleScore(data.house_style_rate),
        greening: calculateProblemScore(data.greening_problems, 4, 5),
        resource_protection: calculateProblemScore(data.resource_problems, 4, 2),
        
        // 服务配套
        road: calculateProblemScore(data.road_problems, 4, 2),
        water: calculateProblemScore(data.water_problems, 4, 2),
        power: (data.power_stable && data.charging_pile) ? 2 : 0,
        
        // 文明乡风
        village_rules: data.village_rules ? 3 : 0,
        culture_space: calculateProblemScore(data.culture_space_problems, 4, 2),
        
        // 乡村治理
        three_public: data.three_public ? 2 : 0,
        disaster_facility: data.disaster_facility ? 2 : 0,
        
        // 产业发展
        industry: calculateIndustryScore(data.industry_level),
        resource_activation: calculateResourceScore(data.resource_level),
        industry_service: calculateServiceScore(data.service_coverage)
    };
    
    return scores;
}

// 显示评分结果
function displayScoreResults(scores) {
    // 计算总分
    let totalScore = 0;
    let totalWeight = 0;
    
    for (const [key, score] of Object.entries(scores)) {
        totalScore += score;
        totalWeight += scoreWeights[key];
    }
    
    // 更新总分显示
    document.getElementById('totalScore').textContent = `${totalScore}/${totalWeight}`;
    
    // 计算得分率
    const scoreRate = (totalScore / totalWeight * 100).toFixed(1);
    document.getElementById('scoreRate').textContent = `${scoreRate}%`;
    
    // 更新进度条
    document.getElementById('totalProgress').style.width = `${scoreRate}%`;
    
    // 评价等级
    let grade = '';
    if (scoreRate >= 90) grade = '优秀';
    else if (scoreRate >= 80) grade = '良好';
    else if (scoreRate >= 70) grade = '中等';
    else if (scoreRate >= 60) grade = '及格';
    else grade = '不及格';
    
    document.getElementById('scoreGrade').textContent = grade;
    
    // 显示详细评分
    const scoreDetails = document.getElementById('scoreDetails');
    scoreDetails.innerHTML = '';
    
    // 按类别分组显示
    const categories = {
        '基本概况': ['resident_population', 'income'],
        '环境整治-三清理': ['lane_problems', 'surrounding_problems', 'ditch_problems'],
        '环境整治-四整治': ['garbage_problems', 'sewage', 'toilet_problems', 'wire_problems'],
        '村庄宜居': ['planning', 'house_control', 'house_style', 'greening', 'resource_protection'],
        '服务配套': ['road', 'water', 'power'],
        '文明乡风': ['village_rules', 'culture_space'],
        '乡村治理': ['three_public', 'disaster_facility'],
        '产业发展': ['industry', 'resource_activation', 'industry_service']
    };
    
    const scoreLabels = {
        resident_population: '常住人口比较',
        income: '村集体经济收入',
        lane_problems: '村内巷道',
        surrounding_problems: '四旁五边',
        ditch_problems: '沟渠池塘',
        garbage_problems: '垃圾处理',
        sewage: '污水处理',
        toilet_problems: '厕所',
        wire_problems: '管线规整',
        planning: '规划引领',
        house_control: '新建农房管控',
        house_style: '农房风貌',
        greening: '绿化美化',
        resource_protection: '资源保护',
        road: '道路',
        water: '供水',
        power: '供电',
        village_rules: '村规民约',
        culture_space: '乡村文化空间',
        three_public: '三务公开',
        disaster_facility: '减灾救灾',
        industry: '特色产业',
        resource_activation: '资源资产盘活',
        industry_service: '产业服务'
    };
    
    for (const [category, items] of Object.entries(categories)) {
        const categoryDiv = document.createElement('div');
        categoryDiv.className = 'category-section';
        
        const header = document.createElement('div');
        header.className = 'category-header';
        header.textContent = category;
        categoryDiv.appendChild(header);
        
        const body = document.createElement('div');
        body.className = 'category-body';
        
        let categoryScore = 0;
        let categoryWeight = 0;
        
        items.forEach(item => {
            const scoreItem = document.createElement('div');
            scoreItem.className = 'score-item';
            
            const nameSpan = document.createElement('span');
            nameSpan.className = 'score-name';
            nameSpan.textContent = scoreLabels[item];
            
            const valueSpan = document.createElement('span');
            valueSpan.className = 'score-value';
            valueSpan.textContent = `${scores[item]}/${scoreWeights[item]}`;
            
            scoreItem.appendChild(nameSpan);
            scoreItem.appendChild(valueSpan);
            body.appendChild(scoreItem);
            
            categoryScore += scores[item];
            categoryWeight += scoreWeights[item];
        });
        
        // 添加类别小计
        const totalItem = document.createElement('div');
        totalItem.className = 'score-item';
        totalItem.style.fontWeight = 'bold';
        totalItem.style.borderTop = '1px solid #ddd';
        
        const totalName = document.createElement('span');
        totalName.className = 'score-name';
        totalName.textContent = '小计';
        
        const totalValue = document.createElement('span');
        totalValue.className = 'score-value';
        totalValue.textContent = `${categoryScore}/${categoryWeight}`;
        
        totalItem.appendChild(totalName);
        totalItem.appendChild(totalValue);
        body.appendChild(totalItem);
        
        categoryDiv.appendChild(body);
        scoreDetails.appendChild(categoryDiv);
    }
}

// 导出Excel
function exportToExcel() {
    const scores = calculateTotalScore();
    let totalScore = 0;
    let totalWeight = 0;
    
    for (const [key, score] of Object.entries(scores)) {
        totalScore += score;
        totalWeight += scoreWeights[key];
    }
    
    const scoreRate = (totalScore / totalWeight * 100).toFixed(1);
    
    const formData = new FormData(document.getElementById('scoringForm'));
    const data = Object.fromEntries(formData.entries());
    
    // 创建工作簿
    const wb = XLSX.utils.book_new();
    
    // 创建评分详情工作表
    const scoreDetails = [];
    
    // 添加表头
    scoreDetails.push(['分类', '项目', '得分', '权重']);
    
    // 按类别分组添加数据
    const categories = {
        '基本概况': ['resident_population', 'income'],
        '环境整治-三清理': ['lane_problems', 'surrounding_problems', 'ditch_problems'],
        '环境整治-四整治': ['garbage_problems', 'sewage', 'toilet_problems', 'wire_problems'],
        '村庄宜居': ['planning', 'house_control', 'house_style', 'greening', 'resource_protection'],
        '服务配套': ['road', 'water', 'power'],
        '文明乡风': ['village_rules', 'culture_space'],
        '乡村治理': ['three_public', 'disaster_facility'],
        '产业发展': ['industry', 'resource_activation', 'industry_service']
    };
    
    const scoreLabels = {
        resident_population: '常住人口比较',
        income: '村集体经济收入',
        lane_problems: '村内巷道',
        surrounding_problems: '四旁五边',
        ditch_problems: '沟渠池塘',
        garbage_problems: '垃圾处理',
        sewage: '污水处理',
        toilet_problems: '厕所',
        wire_problems: '管线规整',
        planning: '规划引领',
        house_control: '新建农房管控',
        house_style: '农房风貌',
        greening: '绿化美化',
        resource_protection: '资源保护',
        road: '道路',
        water: '供水',
        power: '供电',
        village_rules: '村规民约',
        culture_space: '乡村文化空间',
        three_public: '三务公开',
        disaster_facility: '减灾救灾',
        industry: '特色产业',
        resource_activation: '资源资产盘活',
        industry_service: '产业服务'
    };
    
    for (const [category, items] of Object.entries(categories)) {
        scoreDetails.push([category, '', '', '']);
        let categoryScore = 0;
        let categoryWeight = 0;
        
        items.forEach(item => {
            scoreDetails.push(['', scoreLabels[item], scores[item], scoreWeights[item]]);
            categoryScore += scores[item];
            categoryWeight += scoreWeights[item];
        });
        
        scoreDetails.push(['', '小计', categoryScore, categoryWeight]);
        scoreDetails.push(['', '', '', '']);
    }
    
    scoreDetails.push(['总计', '', totalScore, totalWeight]);
    scoreDetails.push(['得分率', '', `${scoreRate}%`, '']);
    
    const ws1 = XLSX.utils.aoa_to_sheet(scoreDetails);
    XLSX.utils.book_append_sheet(wb, ws1, "评分详情");
    
    // 创建基本信息工作表
    const basicInfo = [
        ['县（区）', data.county],
        ['镇', data.town],
        ['行政村', data.village],
        ['自然村数', data.natural_villages],
        ['村民小组数', data.villager_groups],
        ['面积(k㎡)', data.area],
        ['户籍人口', data.household_pop],
        ['常住人口', data.resident_pop],
        ['集体经济收入(万元)', data.income],
        ['总得分', `${totalScore}/${totalWeight}`],
        ['得分率', `${scoreRate}%`],
        ['评价等级', document.getElementById('scoreGrade').textContent],
        ['调查时间', new Date().toLocaleString()]
    ];
    
    const ws2 = XLSX.utils.aoa_to_sheet(basicInfo);
    XLSX.utils.book_append_sheet(wb, ws2, "基本信息");
    
    // 创建特色总结和问题反馈工作表
    const summaryData = [
        ['特色总结', data.feature_summary || ''],
        ['阶段性问题反馈', data.problem_feedback || ''],
        ['特色产业详细说明', data.industry_description || ''],
        ['资源资产盘活详细说明', data.resource_activation_description || ''],
        ['产业服务详细说明', data.industry_service_description || '']
    ];
    
    const ws3 = XLSX.utils.aoa_to_sheet(summaryData);
    XLSX.utils.book_append_sheet(wb, ws3, "总结与说明");
    
    // 导出Excel文件
    XLSX.writeFile(wb, `${data.village}_督查调研_${new Date().toISOString().split('T')[0]}.xlsx`);
    
    alert('Excel文件已生成并下载');
}

// 图片上传功能
function handleImageUpload(input, category) {
    const file = input.files[0];
    if (!file) return;
    
    // 检查文件类型
    if (!file.type.startsWith('image/')) {
        alert('请上传图片文件！');
        return;
    }
    
    const reader = new FileReader();
    reader.onload = function(e) {
        const imageUrl = e.target.result;
        
        // 保存图片数据
        uploadedImages[category].push({
            url: imageUrl,
            name: file.name
        });
        
        // 更新UI
        updateImagePreview(input, imageUrl);
    };
    reader.readAsDataURL(file);
}

function updateImagePreview(input, imageUrl) {
    const container = input.parentElement;
    container.innerHTML = '';
    
    const img = document.createElement('img');
    img.src = imageUrl;
    img.alt = '上传的图片';
    
    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.innerHTML = '×';
    removeBtn.addEventListener('click', function(e) {
        e.stopPropagation();
        // 恢复上传框
        container.innerHTML = `
            <input type="file" accept="image/*" class="image-upload-input" data-category="${input.dataset.category}">
            <div class="image-upload-icon">+</div>
        `;
        // 重新绑定事件
        const newInput = container.querySelector('input');
        newInput.addEventListener('change', function() {
            handleImageUpload(this, this.dataset.category);
        });
        
        // 从存储中移除图片
        const category = input.dataset.category;
        const index = uploadedImages[category].findIndex(img => img.url === imageUrl);
        if (index !== -1) {
            uploadedImages[category].splice(index, 1);
        }
    });
    
    container.appendChild(img);
    container.appendChild(removeBtn);
}

// 事件监听
document.addEventListener('DOMContentLoaded', function() {
    // 标签页切换
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.getAttribute('data-tab');
            
            // 更新标签页状态
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            
            // 更新内容显示
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabId}-tab`).classList.add('active');
        });
    });
    
    // 下一步按钮
    document.querySelectorAll('.next-tab').forEach(button => {
        button.addEventListener('click', function() {
            const nextTab = this.getAttribute('data-next');
            document.querySelector(`.tab[data-tab="${nextTab}"]`).click();
        });
    });
    
    // 上一步按钮
    document.querySelectorAll('.prev-tab').forEach(button => {
        button.addEventListener('click', function() {
            const prevTab = this.getAttribute('data-prev');
            document.querySelector(`.tab[data-tab="${prevTab}"]`).click();
        });
    });
    
    // 计算评分按钮
    document.getElementById('calculateScore').addEventListener('click', function() {
        const scores = calculateTotalScore();
        displayScoreResults(scores);
        document.querySelector('.tab[data-tab="result"]').click();
    });
    
    // 重置表单按钮
    document.getElementById('resetForm').addEventListener('click', function() {
        if (confirm('确定要重新填写所有信息吗？')) {
            document.getElementById('scoringForm').reset();
            // 重置图片上传
            Object.keys(uploadedImages).forEach(category => {
                uploadedImages[category] = [];
            });
            // 重置图片预览
            document.querySelectorAll('.image-upload-item').forEach(item => {
                item.innerHTML = `
                    <input type="file" accept="image/*" class="image-upload-input" data-category="${item.querySelector('input').dataset.category}">
                    <div class="image-upload-icon">+</div>
                `;
                // 重新绑定事件
                const input = item.querySelector('input');
                input.addEventListener('change', function() {
                    handleImageUpload(this, this.dataset.category);
                });
            });
            document.querySelector('.tab[data-tab="basic"]').click();
        }
    });
    
    // 导出结果按钮
    document.getElementById('exportResult').addEventListener('click', exportToExcel);
    
    // 农房风貌进度条更新
    document.getElementById('house_style_rate').addEventListener('input', function() {
        document.getElementById('house_style_progress').style.width = `${this.value}%`;
    });
    
    // 图片上传事件
    document.querySelectorAll('.image-upload-input').forEach(input => {
        input.addEventListener('change', function() {
            handleImageUpload(this, this.dataset.category);
        });
    });
});