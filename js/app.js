// AI播客代运营平台 - 主应用逻辑

const { createApp, ref, onMounted, onUnmounted } = Vue;

const app = createApp({
    setup() {
        // ===== 导航状态 =====
        const scrolled = ref(false);
        const menuOpen = ref(false);

        // ===== 定价状态 =====
        const billingCycle = ref('monthly');
        const selectedPlan = ref(null);

        // ===== 演示区状态 =====
        const activeDemo = ref('topic');
        const topicKeyword = ref('');
        const topics = ref([]);
        const generatingTopics = ref(false);
        const scriptTopic = ref('');
        const script = ref('');
        const generatingScript = ref(false);
        const editProgress = ref(0);
        const editCurrentStep = ref(0);
        const editSteps = ref([
            '上传文件', '音频分离', '字幕生成', 'AI剪辑', '封面生成', '视频合成', '发布准备'
        ]);
        const editInterval = ref(null);

        // ===== 联系表单 =====
        const contactForm = ref({
            name: '',
            email: '',
            platform: '',
            message: ''
        });

        // ===== 功能模块数据 =====
        const features = ref([
            {
                id: 1,
                icon: 'fas fa-search',
                title: '选题策划',
                description: 'AI实时扫描全网热点，结合账号定位输出高转化选题清单',
                gradient: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                items: ['热搜实时追踪', '热度评分系统', '一键审核采用']
            },
            {
                id: 2,
                icon: 'fas fa-pen-fancy',
                title: '内容创作',
                description: '基于选题自动生成播客脚本、视频文案、爆款标题和封面文案',
                gradient: 'linear-gradient(135deg, #06b6d4 0%, #22d3ee 100%)',
                items: ['AI脚本生成', '多平台适配', '标题优化建议']
            },
            {
                id: 3,
                icon: 'fas fa-video',
                title: '剪辑制作',
                description: 'AI自动完成音视频剪辑、字幕添加、特效包装和封面生成',
                gradient: 'linear-gradient(135deg, #f59e0b 0%, #fbbf24 100%)',
                items: ['智能剪辑', '自动字幕', '封面AI生成']
            },
            {
                id: 4,
                icon: 'fas fa-chart-line',
                title: '数据运营',
                description: '多平台数据监控，AI输出复盘报告和优化建议',
                gradient: 'linear-gradient(135deg, #10b981 0%, #34d399 100%)',
                items: ['多平台看板', '趋势分析', 'AI优化建议']
            },
            {
                id: 5,
                icon: 'fas fa-users-cog',
                title: '客户管理',
                description: '订阅收费管理、分成对账、客户服务项目进度跟踪',
                gradient: 'linear-gradient(135deg, #ec4899 0%, #f472b6 100%)',
                items: ['订阅管理', '分成结算', '服务跟踪']
            },
            {
                id: 6,
                icon: 'fas fa-robot',
                title: 'AI员工团队',
                description: '4位专业AI员工协同工作，覆盖全流程自媒体运营',
                gradient: 'linear-gradient(135deg, #8b5cf6 0%, #a78bfa 100%)',
                items: ['选题策划AI', '内容创作AI', '剪辑制作AI', '数据运营AI']
            }
        ]);

        // ===== 定价方案数据 =====
        const pricingPlans = ref([
            {
                name: '基础版',
                monthlyPrice: 2999,
                yearlyPrice: 2399,
                description: '适合个人创作者起步',
                features: [
                    'AI选题策划（每日5个）',
                    'AI脚本生成（每日3篇）',
                    '基础剪辑功能',
                    '单平台数据监控',
                    '邮件支持'
                ],
                buttonText: '选择基础版',
                popular: false
            },
            {
                name: '专业版',
                monthlyPrice: 5999,
                yearlyPrice: 4799,
                description: '适合成长型创作者',
                features: [
                    'AI选题策划（无限）',
                    'AI脚本生成（无限）',
                    '高级剪辑功能',
                    '多平台数据监控',
                    'AI封面生成',
                    '优先技术支持'
                ],
                buttonText: '选择专业版',
                popular: true
            },
            {
                name: '旗舰版',
                monthlyPrice: 12999,
                yearlyPrice: 10399,
                description: '适合团队/MCN机构',
                features: [
                    '全部专业版功能',
                    '多账号管理',
                    '定制化AI训练',
                    'API接口调用',
                    '专属客服经理',
                    '线下培训服务'
                ],
                buttonText: '联系销售',
                popular: false
            }
        ]);

        // ===== 工作流程数据 =====
        const workflowSteps = ref([
            {
                title: '选题策划',
                description: 'AI扫描全网热点，结合你的账号定位和历史数据，输出高转化选题清单，热度评分辅助决策',
                icon: 'fas fa-search',
                color: '#6366f1'
            },
            {
                title: '内容创作',
                description: '基于选定选题，AI自动生成播客脚本、视频文案、爆款标题和封面文案，支持多平台适配',
                icon: 'fas fa-pen',
                color: '#06b6d4'
            },
            {
                title: '剪辑制作',
                description: '上传原始素材，AI自动完成音频分离、字幕生成、智能剪辑、特效包装和封面生成',
                icon: 'fas fa-video',
                color: '#f59e0b'
            },
            {
                title: '审核发布',
                description: '人工审核AI生成内容，确认后一键发布到各平台，支持定时发布和批量发布',
                icon: 'fas fa-check-circle',
                color: '#10b981'
            },
            {
                title: '数据复盘',
                description: 'AI自动收集各平台数据，生成复盘报告和优化建议，持续提升内容质量',
                icon: 'fas fa-chart-line',
                color: '#ec4899'
            }
        ]);

        // ===== 方法 =====
        const scrollTo = (id) => {
            menuOpen.value = false;
            const element = document.getElementById(id);
            if (element) {
                element.scrollIntoView({ behavior: 'smooth' });
            }
        };

        const handleScroll = () => {
            scrolled.value = window.scrollY > 50;
        };

        const getHeatClass = (heat) => {
            if (heat >= 9.0) return 'high';
            if (heat >= 8.0) return 'medium';
            return 'low';
        };

        const generateTopics = () => {
            if (!topicKeyword.value.trim()) {
                alert('请输入关键词');
                return;
            }

            generatingTopics.value = true;
            topics.value = [];

            // 模拟AI生成延迟
            setTimeout(() => {
                const mockTopics = [
                    {
                        id: 1,
                        title: `AI创业者必看：用${topicKeyword.value}搭建自动内容生产线`,
                        heat: 9.2,
                        desc: `深入探讨如何利用${topicKeyword.value}技术，搭建全自动的内容生产和发布流程，适合创业者和技术爱好者。`,
                        views: '85W+'
                    },
                    {
                        id: 2,
                        title: `零基础入门${topicKeyword.value}：从理论到实践`,
                        heat: 8.7,
                        desc: `面向初学者的${topicKeyword.value}入门指南，通过实际案例讲解核心概念和应用方法。`,
                        views: '62W+'
                    },
                    {
                        id: 3,
                        title: `${topicKeyword.value}的10个惊人应用案例`,
                        heat: 9.0,
                        desc: `汇总${topicKeyword.value}在各个领域的创新应用，展示AI技术的无限可能性。`,
                        views: '78W+'
                    },
                    {
                        id: 4,
                        title: `2026年${topicKeyword.value}趋势预测`,
                        heat: 8.5,
                        desc: `基于大数据分析，预测${topicKeyword.value}在未来一年的发展方向和投资机会。`,
                        views: '55W+'
                    }
                ];

                topics.value = mockTopics;
                generatingTopics.value = false;
            }, 1500);
        };

        const generateScript = () => {
            if (!scriptTopic.value.trim()) {
                alert('请输入选题或要求');
                return;
            }

            generatingScript.value = true;
            script.value = '';

            // 模拟AI生成延迟
            setTimeout(() => {
                script.value = `【${scriptTopic.value}】

开篇（0-30秒）：
大家好，欢迎来到本期的分享。今天要和大家聊一个非常热门的话题——${scriptTopic.value}。如果你对这方面感兴趣，或者正在相关领域探索，那这期内容一定不能错过。

主体部分（30秒-8分钟）：
首先，让我们来理解一下什么是${scriptTopic.value}。简单来说，它就是...（此处AI根据实际选题生成详细内容）

接下来，我想分享3个关键要点：
第一点：核心概念和原理
（详细解释）

第二点：实际应用场景
（举例说明）

第三点：未来发展趋势
（分析和预测）

案例分享：
让我给大家讲一个真实的案例...（AI生成相关案例）

结尾部分（8-10分钟）：
总结一下今天的内容，我们讨论了${scriptTopic.value}的核心要点、应用案例和未来趋势。希望这些内容对你有所启发。

如果你觉得这期内容有价值，请点赞、收藏、分享，让更多人看到。也欢迎在评论区留言，告诉我你的想法。我们下期再见！

【备注：本脚本由AI生成，请根据实际情况调整】`;

                generatingScript.value = false;
            }, 2000);
        };

        const startEditing = () => {
            if (editProgress.value > 0 && editProgress.value < 100) {
                return;
            }

            editProgress.value = 0;
            editCurrentStep.value = 0;

            editInterval.value = setInterval(() => {
                editProgress.value += 2;
                editCurrentStep.value = Math.floor(editProgress.value / (100 / editSteps.value.length)) + 1;

                if (editProgress.value >= 100) {
                    clearInterval(editInterval.value);
                    editCurrentStep.value = editSteps.value.length;
                    alert('🎉 AI剪辑完成！视频已准备好发布。');
                }
            }, 100);
        };

        const selectPlan = (plan) => {
            selectedPlan.value = plan.name;
            alert(`您已选择「${plan.name}」方案。\n\n实际部署时，这里将跳转到支付/注册页面。`);
        };

        const submitContact = () => {
            const { name, email, platform, message } = contactForm.value;

            if (!name || !email || !platform || !message) {
                alert('请填写所有必填项');
                return;
            }

            alert(`感谢 ${name} 的咨询！\n\n我们已收到您的信息，AI团队将尽快与您联系。\n\n实际部署时，这里将把信息发送到后台系统。`);

            // 清空表单
            contactForm.value = {
                name: '',
                email: '',
                platform: '',
                message: ''
            };
        };

        // ===== 生命周期 =====
        onMounted(() => {
            window.addEventListener('scroll', handleScroll);
        });

        onUnmounted(() => {
            window.removeEventListener('scroll', handleScroll);
            if (editInterval.value) {
                clearInterval(editInterval.value);
            }
        });

        return {
            // 状态
            scrolled,
            menuOpen,
            billingCycle,
            selectedPlan,
            activeDemo,
            topicKeyword,
            topics,
            generatingTopics,
            scriptTopic,
            script,
            generatingScript,
            editProgress,
            editCurrentStep,
            editSteps,
            contactForm,
            features,
            pricingPlans,
            workflowSteps,

            // 方法
            scrollTo,
            getHeatClass,
            generateTopics,
            generateScript,
            startEditing,
            selectPlan,
            submitContact
        };
    }
});

app.mount('#app');
