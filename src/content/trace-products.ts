// 梁子湖农场 2026 年品类溯源内容。
// 这个文件可以直接在 GitHub 网页上编辑：修改名称、介绍、流程、检测状态等文字，
// 提交后重新构建部署，所有对应的溯源展示页会自动更新。
// 注意：只写农场确认的真实信息；检测结论、认证资质以实际报告和凭证为准。

export interface TraceProcessStep {
  title: string;
  detail: string;
}

export interface TraceProduct {
  slug: string;
  name: string;
  category: '种植' | '养殖';
  variety: string;
  year: string;
  origin: string;
  tagline: string;
  description: string;
  process: TraceProcessStep[];
  usage: string;
  testStatus: string;
}

const origin = '湖北省鄂州市梁子湖区';

export const traceProducts: TraceProduct[] = [
  {
    slug: 'rice-ratoon',
    name: '再生稻',
    category: '种植',
    variety: '水稻 · 再生稻',
    year: '2026',
    origin,
    tagline: '头季收割后再收一季的水稻。',
    description: '再生稻利用头季稻收割后稻桩上的休眠芽继续抽穗结实，在同一块田里收获第二季。头季与再生季的田间管理、收割时间分别记录，方便按批次核对。',
    process: [
      { title: '育秧与移栽', detail: '按当年农事安排育秧、整田、移栽，记录时间与地块。' },
      { title: '头季田间管理', detail: '水肥、植保按平台农事记录执行，投入品使用留痕。' },
      { title: '头季收割', detail: '收割时保留适宜高度的稻桩，为再生季萌发创造条件。' },
      { title: '再生季管理', detail: '稻桩休眠芽萌发后继续进行水肥与病虫害管理。' },
      { title: '再生季收获', detail: '再生季成熟后收割、晾晒、入库，单独登记批次。' },
    ],
    usage: '再生季稻米适合日常煮饭、熬粥，两季米分开存放与销售时可分别查询。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'rice-meiliangyou',
    name: '魅两优菊丰占香稻',
    category: '种植',
    variety: '水稻 · 魅两优菊丰占（香稻）',
    year: '2026',
    origin,
    tagline: '农场 2026 年种植的香稻品种。',
    description: '魅两优菊丰占是农场 2026 年选择的香稻种植品种，按中稻农事安排种植与管理。品种来源、种植面积和实际农事操作以平台登记为准。',
    process: [
      { title: '品种与育秧', detail: '按品种特性安排浸种、催芽、育秧，记录品种与批次对应关系。' },
      { title: '移栽定植', detail: '整田后按合理密度移栽，登记地块与时间。' },
      { title: '水肥与植保', detail: '分蘖、拔节、抽穗各阶段按农事记录进行水肥与病虫害管理。' },
      { title: '成熟收获', detail: '成熟后收割、晾晒、烘干、入库，形成可查询的生产批次。' },
    ],
    usage: '香稻米煮饭香气较明显，适合家庭日常主食，也可按农场包装规格选购。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'rice-zhuliangyou5298',
    name: '珠两优5298中稻',
    category: '种植',
    variety: '水稻 · 珠两优5298（中稻）',
    year: '2026',
    origin,
    tagline: '农场 2026 年种植的中稻品种。',
    description: '珠两优5298 为农场 2026 年种植的中稻品种，生育期按中稻安排。播栽时间、田间管理和收获入库均按批次登记，便于追溯当季生产情况。',
    process: [
      { title: '育秧准备', detail: '按中稻播期育秧，记录品种、秧田与备耕情况。' },
      { title: '移栽与密植', detail: '按品种要求整田移栽，记录地块、时间与密度。' },
      { title: '分蘖至抽穗管理', detail: '各生育期水肥、晒田、植保按农事记录执行。' },
      { title: '灌浆与收获', detail: '灌浆成熟期加强田间观察，成熟后收割、晾晒、入库。' },
    ],
    usage: '中稻米适合日常米饭、盖饭等家庭烹饪，具体口感以当年收获批次为准。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'rapeseed',
    name: '油菜',
    category: '种植',
    variety: '油料作物 · 油菜',
    year: '2026',
    origin,
    tagline: '农场 2026 年种植的油料作物。',
    description: '油菜是农场 2026 年种植的油料作物，秋冬播或春播按当年农事计划执行。苗期、蕾薹期、花期和成熟收获的管理记录归入对应地块与批次。',
    process: [
      { title: '整地播种', detail: '整地后按农事安排播种或育苗移栽，记录地块与时间。' },
      { title: '苗期管理', detail: '间苗、补苗、除草与水肥管理，记录实际投入。' },
      { title: '蕾薹与花期管理', detail: '追施薹肥、清沟排水、病虫害防治按农事记录执行。' },
      { title: '成熟收获', detail: '角果成熟后收割、晾晒、脱粒、入库，形成生产批次。' },
    ],
    usage: '油菜籽用于压榨菜籽油，嫩苗期油菜也可作时令蔬菜，按实际采收用途区分。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'wuchang-fish',
    name: '武昌鱼',
    category: '养殖',
    variety: '淡水鱼 · 武昌鱼（团头鲂）',
    year: '2026',
    origin,
    tagline: '梁子湖水域养殖的淡水鱼类。',
    description: '武昌鱼（团头鲂）是梁子湖农场的淡水养殖品类之一。苗种投放、饲料投喂、水质管理与起捕记录按塘口和批次登记，便于核对养殖过程。',
    process: [
      { title: '塘口与苗种', detail: '清塘、消毒、肥水后投放苗种，记录苗种来源、规格与数量。' },
      { title: '日常投喂', detail: '按生长阶段投喂，饲料与投入品使用登记留痕。' },
      { title: '水质与病害管理', detail: '定期记录水质指标、增氧与病害防治情况。' },
      { title: '起捕上市', detail: '达到上市规格后起捕，按批次登记数量与去向。' },
    ],
    usage: '适合清蒸、红烧等家常做法，鲜活或冰鲜状态以实际销售批次为准。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'four-major-carps',
    name: '四大家鱼',
    category: '养殖',
    variety: '淡水鱼 · 青鱼、草鱼、鲢鱼、鳙鱼',
    year: '2026',
    origin,
    tagline: '梁子湖水域混养的常规淡水鱼。',
    description: '四大家鱼指青鱼、草鱼、鲢鱼、鳙鱼，按塘口进行品种搭配与混养。各品种的投放数量、投喂与起捕记录分别登记，避免把不同品种混为同一批次。',
    process: [
      { title: '塘口准备', detail: '清塘、消毒、肥水，按品种搭配制定投放计划。' },
      { title: '苗种投放', detail: '分品种记录苗种来源、规格、数量与投放时间。' },
      { title: '投喂与水质', detail: '按品种食性投喂并管理水质，增氧与病害防治留痕。' },
      { title: '分品种起捕', detail: '按品种与规格起捕，分别登记批次与去向。' },
    ],
    usage: '草鱼适合红烧与鱼片，鲢鱼、鳙鱼适合炖汤与剁椒鱼头，青鱼适合腌制与红烧。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'crayfish',
    name: '小龙虾',
    category: '养殖',
    variety: '淡水虾 · 克氏原螯虾',
    year: '2026',
    origin,
    tagline: '梁子湖农场养殖的淡水小龙虾。',
    description: '小龙虾（克氏原螯虾）是农场 2026 年主要养殖品类之一。苗种、水草、水质、投喂与起捕地笼记录按塘口登记，销售批次可对应到具体塘口。',
    process: [
      { title: '塘口与种草', detail: '清塘、消毒、栽种水草并调节水质，为投苗做准备。' },
      { title: '投苗与投喂', detail: '记录苗种来源、规格、数量，按生长阶段投喂并登记。' },
      { title: '水质与底质管理', detail: '定期记录水质、增氧、改底与病害防治情况。' },
      { title: '地笼起捕', detail: '按规格分批起捕，分拣后登记数量、批次与去向。' },
    ],
    usage: '适合麻辣、蒜蓉、十三香等做法，烹饪前充分清洗并彻底加热。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'crab',
    name: '螃蟹',
    category: '养殖',
    variety: '淡水蟹 · 中华绒螯蟹',
    year: '2026',
    origin,
    tagline: '梁子湖水域养殖的中华绒螯蟹。',
    description: '螃蟹（中华绒螯蟹）按塘口进行苗种投放、水草养护、水质管理和投喂记录。成熟季节起捕后按规格分拣，形成可查询的销售批次。',
    process: [
      { title: '塘口与苗种', detail: '清塘消毒、栽种水草，记录蟹种来源、规格与投放数量。' },
      { title: '水草与水质', detail: '维护水草覆盖与水质指标，定期增氧、改底并记录。' },
      { title: '投喂与蜕壳管理', detail: '按蜕壳生长阶段投喂，观察并记录生长与病害情况。' },
      { title: '成熟起捕', detail: '成熟季按规格起捕、分拣、暂养，登记批次与去向。' },
    ],
    usage: '适合清蒸保留原味，也可醉蟹、香辣蟹等做法，食用前彻底加热。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'duck',
    name: '鸭子',
    category: '养殖',
    variety: '家禽 · 鸭',
    year: '2026',
    origin,
    tagline: '农场 2026 年养殖的家禽品类。',
    description: '鸭子是农场 2026 年养殖的家禽品类，按养殖区域和批次记录苗鸭来源、饲料投喂、防疫与出栏情况。蛋用与肉用按实际养殖用途区分登记。',
    process: [
      { title: '苗鸭与育雏', detail: '记录苗鸭来源、数量与育雏期温度、饮水、开食管理。' },
      { title: '生长期投喂', detail: '按阶段调整饲料与放牧、圈养安排，饲料与投入品留痕。' },
      { title: '防疫与巡检', detail: '按养殖要求进行防疫与日常巡检，异常情况单独记录。' },
      { title: '出栏', detail: '达到出栏标准后按批次登记数量与去向。' },
    ],
    usage: '适合炖汤、红烧、卤制等做法，鸭蛋按实际生产情况另行登记。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'orange',
    name: '橙子',
    category: '种植',
    variety: '水果 · 橙',
    year: '2026',
    origin,
    tagline: '农场果园 2026 年采收的橙子。',
    description: '橙子是农场 2026 年水果采收品类之一。果园按地块记录修剪、施肥、保花保果、病虫害防治与采收时间，采摘后按成熟度分拣入库。',
    process: [
      { title: '果园管理', detail: '冬季修剪、清园与基肥，记录地块与投入品。' },
      { title: '花果期管理', detail: '保花保果、疏果与水肥管理，按农事记录执行。' },
      { title: '生长期植保', detail: '病虫害巡查与防治，记录方法与依据。' },
      { title: '采收与分拣', detail: '按成熟度分批采收、分拣、包装，登记批次与去向。' },
    ],
    usage: '鲜食为主，也可榨汁，常温或冷藏保存以实际包装说明为准。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'pomelo',
    name: '柚子',
    category: '种植',
    variety: '水果 · 柚',
    year: '2026',
    origin,
    tagline: '农场果园 2026 年采收的柚子。',
    description: '柚子是农场 2026 年水果采收品类之一。全年按物候期进行修剪、施肥、疏花疏果与病虫防治，成熟后采收、分拣，按批次记录。',
    process: [
      { title: '修剪与清园', detail: '按树势修剪并清园，记录基肥与地块。' },
      { title: '花果管理', detail: '疏花疏果、保果与水肥管理，按农事记录执行。' },
      { title: '果实生长期管理', detail: '病虫防治与水分管理，留意裂果与品质变化。' },
      { title: '采收与包装', detail: '成熟后采收、分拣、包装，登记批次与去向。' },
    ],
    usage: '鲜食或制作蜂蜜柚子茶，果皮可按家庭习惯利用，注意适量食用。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
  {
    slug: 'peach',
    name: '桃子',
    category: '种植',
    variety: '水果 · 桃',
    year: '2026',
    origin,
    tagline: '农场果园 2026 年采收的桃子。',
    description: '桃子是农场 2026 年水果采收品类之一。按品种与地块记录修剪、疏花疏果、套袋或植保管理与采收时间，采后按大小与成熟度分级。',
    process: [
      { title: '休眠期修剪', detail: '冬季修剪、清园与基肥，记录地块与投入品。' },
      { title: '开花坐果期', detail: '花期管理、疏花疏果，按农事记录执行。' },
      { title: '果实膨大期', detail: '水肥与病虫害管理，记录套袋或植保措施。' },
      { title: '采收与分级', detail: '按成熟度分批采收、分级、包装，登记批次与去向。' },
    ],
    usage: '鲜食为主，也可制作桃酱、罐头，成熟度较高的桃子建议尽快食用。',
    testStatus: '本批次的检测与资质资料以农场登记和实际检测报告为准，陆续补充公开。',
  },
];

export function findTraceProduct(slug: string): TraceProduct | undefined {
  return traceProducts.find((product) => product.slug === slug);
}
