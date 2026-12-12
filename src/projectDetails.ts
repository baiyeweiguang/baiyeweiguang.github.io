interface ProjectDetail {
  context: string;
  actions: { title: string; text: string }[];
  outcomes: (string | { text: string; link: { label: string; href: string } })[];
  resources: { label: string; href: string }[];
  figures?: { src: string; alt: string; caption: string; width: number; height: number }[];
  videos?: {
    title: string;
    caption: string;
    src: string;
    poster: string;
    width: number;
    height: number;
    prompt?: string;
    result?: string;
  }[];
}

export const projectDetails: Record<string, ProjectDetail> = {
  worldsplice: {
    context: 'WorldSplice 把 Coding Agent 接入可运行的 3D 世界。Agent 根据参考资料编辑场景源码、发布修订，再从玩家视角检查改动。玩家可以边走边改，同一次模拟还能为外部 Renderer 提供渲染条件。',
    actions: [
      {
        title: '让 Agent 找到要改的对象',
        text: '我为每个世界建立独立工作区，用 WORLD.md 保存创作意图，用 state.md 关联实体、系统与源码。WorldAgent 可以检索资料、查询当前世界、修改代码，并从玩家视角复查结果。',
      },
      {
        title: '让试玩和版本对比共用一套世界',
        text: '我把工作区草稿、已发布修订和玩家存档分开管理。Agent 通过 world_patch 提交修订。Three.js 运行时按固定步长推进模拟，可在相同相机与时刻回放两个版本，检查一次修改究竟改变了什么。',
      },
      {
        title: '为 Renderer 提供对齐的输入',
        text: '我在 WorldEngine 中实现按需采集。RGB、白模、基色、深度、法线、金属度、粗糙度、语义和运动向量取自同一相机和模拟时刻。离线序列记录帧、tick 与通道文件，实时订阅者可接收所选通道。',
      },
    ],
    outcomes: [],
    videos: [
      {
        title: '从 TUM 参考视频重建办公室',
        caption: '先用 10 秒参考视频的 RGB 画面建立基线，再依据相机与深度观测修正桌面物体和柜体。00:46 起，原视频、RGB 基线与修正版沿同一相机轨迹并排播放。',
        result: '在本次 16 个标定机位上，相对深度误差落在 5% 容差内的有效像素占比从 52.68% 增至 83.34%。两次比较均取 tick 0，以同一份观测深度为参照，各评估 2,131,954 个有效像素。',
        src: '/media/worldsplice/tum.mp4',
        poster: '/media/worldsplice/tum-poster.webp',
        width: 1920,
        height: 1080,
      },
      {
        title: '从一句话创建创新港校园漫游',
        prompt: '请自行搜索资料，重建西安交通大学创新港校区的世界，漫游路线从风帆广场到涵英楼。',
        caption: 'Agent 自行检索校园设计图、航拍和建筑照片，搭建风帆广场至涵英楼的路线。00:33 起进入实机漫游，经西迁大道和西迁广场抵达涵英楼南入口。沿途间距据公开资料近似还原。',
        src: '/media/worldsplice/innovation-harbour.mp4',
        poster: '/media/worldsplice/innovation-harbour-poster.webp',
        width: 1920,
        height: 1080,
      },
      {
        title: '从玩家视角导出多路 Proxy',
        caption: '角色穿过街道时，右侧接收窗口同步显示多个渲染通道。观察道路边界和角色轮廓，可以看到它们随同一次移动一起变化。',
        src: '/media/worldsplice/proxy.mp4',
        poster: '/media/worldsplice/proxy-poster.webp',
        width: 1920,
        height: 984,
      },
    ],
    resources: [
      { label: '落球示例与运行说明', href: 'https://github.com/baiyeweiguang/WorldSplice#readme' },
      { label: 'G-Buffer 通道定义', href: 'https://github.com/baiyeweiguang/WorldSplice/blob/main/WorldEngine/src/capture-channels.ts' },
    ],
  },
  vela: {
    context: '《星轨花盘》外圈的 120 个刻度遵循同一条排布规则。直接生成 SVG 时，模型要反复写出相似的标签和旋转角度。用 VELA（Vector Expression Language for Agents），模型只需写一次规则，编译器就能算出每个刻度的位置并生成对应的图形。',
    actions: [
      {
        title: '面向模型的语法设计',
        text: '保留 SVG 的元素名和文档树，用位置参数缩短常见图形的写法，用属性展开复用样式。计算部分沿用常见的 JavaScript 语法，并根据分词结果选择关键字。',
      },
      {
        title: '在编译期生成几何与动画',
        text: '实现支持函数、循环和递归的编译器。函数计算坐标，参数化宏生成图形节点。同一段程序可以通过调整参数增加曲线密度或关键帧数量，输出标准 SVG。',
      },
      {
        title: '从渲染结果追溯到源码',
        text: '为输出节点记录源码位置和宏调用链，按生成步骤导出 SVG 快照。检查器跟踪尚未解析的引用，便于定位缺失的渐变、裁剪路径或重复的 ID。',
      },
    ],
    outcomes: [
      {
        text: '把分形树的递归深度从 5 改到 7，花苞从 32 个增加到 128 个。编译后的 SVG 从 3,510 增至 14,521 个 Token，两份 VELA 源码均为 171 个 Token。',
        link: { label: '查看分形树示例', href: 'https://github.com/baiyeweiguang/VELA/blob/main/examples/branches.vela' },
      },
      {
        text: '将 8 份已有 SVG 自动导入 VELA 并进行精确优化，用 o200k_base 统计的 Token 总数从 13,375 降至 10,777，减少 19.42%。',
        link: { label: '查看逐例计数与渲染验证', href: 'https://github.com/baiyeweiguang/VELA/tree/main/benchmarks' },
      },
    ],
    resources: [
      { label: '模型生成指南', href: 'https://github.com/baiyeweiguang/VELA/blob/main/docs/model-guide.md' },
      { label: '语言规范', href: 'https://github.com/baiyeweiguang/VELA/blob/main/docs/spec.md' },
      { label: '编译器使用说明', href: 'https://github.com/baiyeweiguang/VELA/blob/main/docs/usage.md' },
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
