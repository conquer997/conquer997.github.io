// Display order follows the acceptance or preprint announcement, newest first.
// The year on a venue badge is its conference edition, not the announcement date.
const papers = [
  {id:"controlearth", short:"ControlEarth", venue:"arXiv", year:2026, month:"12",
   title:"ControlEarth: Controllable Ultra-High-Resolution Image Generation for Earth Observation",
   authors:["Ziqi Ye","Zepeng Xin","Zhen Zou","Danfeng Li","Ziyang Gong","Hongruixuan Chen","Di Wang","Xiaoxing Hu","Dongshuo Yin","Zhihang Zhong","Yue Zhou","Xiangyong Cao","Xue Yang","Yansheng Li","Haifeng Li","Feng Xu","Haipeng Wang","Junchi Yan"],
   paper:"https://arxiv.org/pdf/2612.06315", project:"https://conquer997.github.io/ControlEarth/", huggingface:"https://huggingface.co/papers/2612.06315", code:"https://github.com/VisionXLab/ControlEarth", dataset:"https://huggingface.co/datasets/conquer997/ControlEarth-4K"},
  {id:"airviewcars", short:"AirViewCars", venue:"arXiv", year:2026, month:"12",
   title:"AirViewCars: Aerial Views for Active Fine-Grained Vehicle Recognition",
   authors:["Lan Luo","Haojia Wei","Jue Chen","Ziqi Ye","Xue Jiang","Zhihang Zhong","Yue Zhou"],
   paper:"https://arxiv.org/abs/2612.05439", project:"https://rileyluolan.github.io/AirViewCars/", huggingface:"https://huggingface.co/papers/2612.05439"},
  {id:"crossearth-sar", short:"CrossEarth-SAR", venue:"AAAI", year:2027,
   title:"CrossEarth-SAR: A SAR-Centric and Billion-Scale Geospatial Foundation Model for Domain Generalizable Semantic Segmentation",
   authors:["Ziqi Ye","Ziyang Gong","Ning Liao","Xiaoxing Hu","Di Wang","Hongruixuan Chen","Chen Huang","Yiguo He","Yuru Jia","Xiaoxing Wang","Haipeng Wang","Xue Yang","Junchi Yan"],
   paper:"https://arxiv.org/abs/2603.12008", code:"https://github.com/VisionXLab/CrossEarth-SAR", project:"https://crossearth.cn/"},
  {id:"evaomni", short:"EvaOmni", venue:"arXiv", year:2026, month:"10",
   title:"EvaOmni: An Evidence-Grounded Benchmark for Audio-Visual Reasoning",
   authors:["Xiaoxing Hu","Wenxi Yao","Chaoyuan Shi","Ziqi Ye","Xiaorong Guo","Peixuan Li","Zhuoran Sun","Ziyang Gong","Peiyuan Zhang","Mingxin Liu","Shuran Ma","Hongbo Liu","Xiaomin Yu","Yu Tian","Wentao Wang","Zhenjie Yang","Jian Hu","Yunhang Shen","Haoyu Cao","Xue Yang"],
   paper:"https://arxiv.org/abs/2610.28444", code:"https://github.com/VisionXLab/EvaOmni", project:"https://xiaoxing2001.github.io/EvaOmni.github.io/"},
  {id:"proclip", short:"ProCLIP", venue:"NeurIPS", year:2026,
   title:"ProCLIP: Progressive Vision-Language Alignment via LLM-based Embedder",
   authors:["Xiaoxing Hu","Kaicheng Yang","Ziqi Ye","Ziyang Gong","Qi Ming","Zonghao Guo","Yu Tian","Xiang An","Ziyong Feng","Xue Yang"],
   paper:"https://arxiv.org/abs/2510.18795v5", code:"https://github.com/VisionXLab/ProCLIP", scholar:"hqOjcs7Dif8C"},
  {id:"freestyle", short:"FreeStyle", venue:"arXiv", year:2026, month:"06",
   title:"FreeStyle: Free Control of Style-Content Dual-Reference Generation from Community LoRA Mining",
   authors:["Jinghong Lan","Wei Cheng","Yunuo Chen","Ziqi Ye","Peng Xing","Yixiao Fang","Rui Wang","Yufeng Yang","Xuanyang Zhang","Xianfang Zeng","Difan Zou","Gang Yu","Chi Zhang"],
   paper:"https://arxiv.org/abs/2606.20506", code:"https://github.com/Blue2Giant/FreeStyle", project:"https://blue2giant.github.io/FreeStyle/", scholar:"Se3iqnhoufwC"},
  {id:"fusar-gpt", short:"FUSAR-GPT", venue:"CVPR", year:2026,
   title:"FUSAR-GPT: A Spatiotemporal Feature-Embedded and Two-Stage Decoupled Visual Language Model for SAR Imagery",
   authors:["Xiaokun Zhang","Yi Yang","Ziqi Ye","Baiyun","Xiaorong Guo","Qingchen Fang","Ruyi Zhang","Xinpeng Zhou","Haipeng Wang"],
   paper:"https://openaccess.thecvf.com/content/CVPR2026/papers/Zhang_FUSAR-GPT_A_Spatiotemporal_Feature-Embedded_and_Two-Stage_Decoupled_Visual_Language_Model_CVPR_2026_paper.pdf", code:"https://github.com/kklvyyhadr/FUSAR-GPT", scholar:"ufrVoPGSRksC"},
  {id:"of-diff", short:"OF-Diff", venue:"ICLR", year:2026,
   title:"Object Fidelity Diffusion for Remote Sensing Image Generation",
   authors:["Ziqi Ye","Shuran Ma","Jie Yang","Xiaoyi Yang","Yi Yang","Ziyang Gong","Xue Yang","Haipeng Wang"],
   paper:"https://proceedings.iclr.cc/paper_files/paper/2026/hash/06b71ad997f7e3e4b2e2f2ea12e5a759-Abstract-Conference.html", code:"https://github.com/VisionXLab/OF-Diff", scholar:"eQOLeE2rZwMC"},
  {id:"fusar-klip", short:"FUSAR-KLIP", venue:"arXiv", year:2025,
   title:"FUSAR-KLIP: Towards Multimodal Foundation Models for Remote Sensing",
   authors:["Yi Yang","Xiaokun Zhang","Qingchen Fang","Jing Liu","Ziqi Ye","Rui Li","Li Liu","Haipeng Wang"],
   paper:"https://arxiv.org/abs/2509.23927", code:"https://github.com/yangyifremad/FUSAR-KLIP", scholar:"WF5omc3nYNoC"}
];

// News is dated independently of the publication year. Items may link to a
// selected paper by ID or to a public resource without adding a publication.
const newsItems = [
  {month:"2026-12", paperId:"controlearth", text:"is now available on arXiv."},
  {month:"2026-12", paperId:"airviewcars", text:"is now available on arXiv."},
  {month:"2026-12", paperId:"crossearth-sar", text:"and CrossEarth-Wave have been accepted by AAAI 2027."},
  {month:"2026-10", name:"EvaOmni", url:"https://arxiv.org/pdf/2610.28444", text:"is now open source."},
  {month:"2026-09", paperId:"proclip", text:"has been accepted by NeurIPS 2026."},
  {month:"2026-06", paperId:"freestyle", text:"is now available on arXiv."},
  {month:"2026-03", paperId:"fusar-gpt", text:"has been accepted by CVPR 2026."},
  {month:"2025-12", paperId:"of-diff", text:"has been accepted by ICLR 2026."}
];
