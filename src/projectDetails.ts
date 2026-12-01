interface ProjectDetail {
  context: string;
  actions: { title: string; text: string }[];
  outcomes: (string | { text: string; link: { label: string; href: string } })[];
  resources: { label: string; href: string }[];
  figures?: { src: string; alt: string; caption: string; width: number; height: number }[];
  videos?: { title: string; caption: string; src: string; poster: string; width: number; height: number }[];
}

export const projectDetails: Record<string, ProjectDetail> = {
  worldsplice: {
    context: '我希望让用户边玩边改一个 3D 世界。Agent 需要理解当前场景、修改场景与规则，再从玩家视角检查改动。',
    actions: [
      {
        title: '搭建世界编辑 Agent',
        text: '基于 Pi 构建 Harness，为每个世界配置独立工作区和执行沙箱。实现相机观测、实体查询与代码提交工具，让 Agent 根据运行反馈修改代码。',
      },
      {
        title: '实现边玩边改',
        text: '用 Three.js 和 Rapier 搭建可玩的世界模板，分离运行版本和编辑版本，通过热补丁应用改动。用分层记忆保存创作意图及实体与代码的映射。',
      },
      {
        title: '对接生成式渲染',
        text: '用 WebGL 2 从同一相机、同一时刻采集 RGB、白模、深度、法线、语义和运动向量等九类通道，供外部渲染模型使用。',
      },
    ],
    outcomes: [
      '在浏览器打通世界游玩、Agent 编辑与多通道预览。',
      '连续编辑任务中，分层记忆使 Token 用量减少 50% 以上。',
    ],
    resources: [
      { label: '落球示例与运行说明', href: 'https://github.com/baiyeweiguang/WorldSplice#readme' },
      { label: 'G-Buffer 通道定义', href: 'https://github.com/baiyeweiguang/WorldSplice/blob/main/WorldEngine/src/capture-channels.ts' },
    ],
  },
  flowdiva: {
    context: '图像模型经过奖励后训练后，同一提示词常生成相似的构图。我在西湖大学 AGI Lab 研究了无条件生成分支的坍塌，以及它如何削弱 CFG 对多样性的调节能力。',
    actions: [
      {
        title: '保留无条件生成先验',
        text: '提出无条件参考正则化 URR，在高噪声阶段对齐基础模型的空提示词预测，使后训练模型仍能利用预训练先验。',
      },
      {
        title: '给每张图像分配多样性优势',
        text: '基于 DreamSim 特征和 Vendi Score 分解组内多样性，将各样本的贡献加入 Flow 强化学习的优势函数。',
      },
      {
        title: '让推理阶段可以调节多样性',
        text: '结合时间步调度 CFG，在采样时调整有条件与无条件预测的权重，用单个模型控制质量与多样性的权衡。',
      },
    ],
    outcomes: [
      '在 DrawBench 上，相比 DiffusionNFT，在相近 PickScore 下提升了多项多样性指标。',
      '第一作者论文，CVPR 2027 在投。',
    ],
    resources: [],
  },
  ekfedit: {
    context: '文本引导编辑需要改到指定对象，同时保留背景和结构。现有免训练方法容易因反演误差或轨迹漂移而破坏原图内容。',
    actions: [
      {
        title: '把编辑建模为状态估计',
        text: '我提出 EKFEdit，用无反演编辑轨迹预测图像潜变量，再用扩展卡尔曼滤波根据外部观测校正轨迹。',
      },
      {
        title: '实现两种观测器',
        text: '接入 RF-Solver 和 DNAEdit，分别构建 EKFEdit-RF 与 EKFEdit-DNA。使用有限差分和 Jacobian 对角近似降低高维推理开销。',
      },
      {
        title: '减少编辑重影',
        text: '加入动态噪声调度与轨迹对齐，在修正目标语义的同时减少背景和结构偏移。',
      },
    ],
    outcomes: [
      '在 PIE-Bench 上，相比 FlowEdit，代表性对照中 LPIPS 降低约 29%，背景结构保持表现改善。',
      '以第一作者发表于 IJCAI 2026，开源方法实现与编辑样例。',
    ],
    resources: [
      { label: '卡尔曼滤波实现', href: 'https://github.com/baiyeweiguang/EKFEdit/blob/main/src/extended_kalman_filter.py' },
      { label: '运行编辑样例', href: 'https://github.com/baiyeweiguang/EKFEdit#demo' },
    ],
  },
  robomaster: {
    context: '比赛机器人需要在目标移动、视角变化和算力受限的情况下，持续完成视觉识别、位姿估计和跟踪。',
    actions: [
      {
        title: '开发视觉算法',
        text: '基于 YOLOv8 检测关键点，结合 PnP 与 Bundle Adjustment 解算单目位姿，用扩展卡尔曼滤波进行连续帧跟踪。',
      },
      {
        title: '部署到比赛机器人',
        text: '用 C++、OpenCV 和 OpenVINO 实现图像预处理与推理。把相机驱动、识别、跟踪和通信接入 ROS2，在真机上联调。',
      },
      {
        title: '提高现场运行稳定性',
        text: '在比赛系统中加入异步推理、节点心跳检测、热备份和 systemd 自启动，支持节点异常时恢复。',
      },
    ],
    outcomes: [
      '完成视觉算法部署与真机联调，将识别、位姿解算与跟踪接入比赛机器人。',
      '获 RoboMaster 赛事最高个人荣誉 RM AWARD 提名。',
      '2022—2024 年获 RoboMaster 全国二等奖、三等奖。',
    ],
    resources: [],
    videos: [
      {
        title: '视觉系统真机演示',
        caption: '在比赛机器人上验证视觉识别和跟踪。',
        src: '/media/robomaster-robot.mp4',
        poster: '/media/robomaster-robot.webp',
        width: 1280,
        height: 720,
      },
      {
        title: 'Foxglove 远程可视化调试',
        caption: '画面并列展示相机观测与目标坐标系。',
        src: '/media/robomaster-foxglove.mp4',
        poster: '/media/robomaster-foxglove.webp',
        width: 1280,
        height: 720,
      },
    ],
  },
  'csu-rm-sentry': {
    context: '我负责中南大学 FYT 战队哨兵机器人上位机的定位与导航。比赛场地有坡道，机器人需要持续估计位姿，区分可通行的地面和障碍物，再自主到达指定位置。',
    actions: [
      {
        title: '搭建定位与重定位流程',
        text: '将 Livox MID-360 接入 ROS2，通过 Point-LIO 或 FAST-LIO2 融合激光雷达和 IMU 来估计连续位姿，使用 ICP 完成初始地图对齐和重定位。',
      },
      {
        title: '从三维点云提取障碍物',
        text: '用 LineFit 分离地面与障碍物，减少坡面被误判为障碍的情况，再将障碍物点云投影为二维 LaserScan，供导航代价地图使用。',
      },
      {
        title: '将感知与路径规划联通',
        text: '把定位与障碍物观测接入 Nav2，使用 TEB 局部规划器生成可执行路径，并在 RViz 中检查点云分割、代价地图和规划结果。',
      },
    ],
    outcomes: [
      '打通建图、重定位、地面分割与自主导航，支持机器人在有坡道的场地行驶。',
      '2024 年，中国机器人及人工智能大赛机器人应用赛（智能驾驶）全国一等奖。',
      {
        text: '2022 年，全国大学生智能汽车竞赛室外 ROS 无人车竞速赛全国一等奖。',
        link: {
          label: '查看总决赛成绩公告',
          href: 'https://www.smartcar.zone/upload/files/2022/12/%E7%AC%AC%E5%8D%81%E4%B8%83%E5%B1%8A%E5%85%A8%E5%9B%BD%E5%A4%A7%E5%AD%A6%E7%94%9F%E6%99%BA%E8%83%BD%E6%B1%BD%E8%BD%A6%E7%AB%9E%E8%B5%9B%E5%AE%A4%E5%A4%96%E4%B8%93%E9%A1%B9%E8%B5%9B%E6%80%BB%E5%86%B3%E8%B5%9B%E6%88%90%E7%BB%A9%E5%85%AC%E5%91%8A.pdf#page=1',
        },
      },
      '定位与导航的参考实现、启动脚本和效果截图已开源。',
    ],
    resources: [],
    videos: [
      {
        title: '机器人真机导航',
        caption: '实拍画面与导航地图同屏，展示机器人在场地内自主行驶。',
        src: '/media/sentry-robot.mp4',
        poster: '/media/sentry-robot.webp',
        width: 1280,
        height: 720,
      },
      {
        title: 'Gazebo 导航仿真',
        caption: '通过 ROS2 与 Gazebo 验证定位、地图和路径规划流程。',
        src: '/media/sentry-gazebo.mp4',
        poster: '/media/sentry-gazebo.webp',
        width: 1280,
        height: 720,
      },
      {
        title: '导航框架迁移至竞速无人车',
        caption: '在另一款移动平台上复用导航框架，完成竞速赛道演示。',
        src: '/media/sentry-racing.mp4',
        poster: '/media/sentry-racing.webp',
        width: 1280,
        height: 548,
      },
    ],
    figures: [
      {
        src: '/media/sentry-ground-segmentation.webp',
        alt: 'RViz 中以绿色和红色显示的地面与障碍物点云',
        caption: '从激光雷达点云中分离地面和障碍物',
        width: 733,
        height: 585,
      },
      {
        src: '/media/sentry-rviz.webp',
        alt: 'RViz 中 Nav2 显示的代价地图和规划路径',
        caption: '在 RViz 中查看 Nav2 代价地图与规划路径',
        width: 1036,
        height: 745,
      },
    ],
  },
};
