export const Schema = z.object({
  世界: z.object({
    当前时间: z.string().prefault('天授二年 三月十七 酉时'),
    天气: z.string().prefault('雨收云霁'),
    当前区域: z.string().prefault('洛阳神都·西市老茶肆'),
    已辟私坛: z.array(z.string()).prefault([]),
    江湖风闻: z.array(z.string()).prefault([]),
  }).prefault({}),

  主角: z.object({
    元炁: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 99999)).prefault(100),
    元炁上限: z.coerce.number().transform(v => _.clamp(Math.round(v), 100, 99999)).prefault(100),
    银两: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 999999)).prefault(0),
    丹毒: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 100)).prefault(0),
    正道声望: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 9999)).prefault(0),
    风月恶名: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 9999)).prefault(0),
    师承: z.string().prefault('无（游方外差）'),
    掌握本领: z.array(z.string()).prefault([]),
    随身行囊: z.record(z.string().describe('物品名'), z.string()).prefault({}),
  }).transform(data => ({
    ...data,
    元炁: _.clamp(data.元炁, 0, data.元炁上限),
  })).prefault({}),

  委托与契约: z.object({
    进行中委托: z.record(z.string().describe('委托名'), z.string()).prefault({}),
    定期复诊契: z.record(z.string().describe('女子姓名'), z.string()).prefault({}),
  }).prefault({}),

  录册女子: z.record(
    z.string().describe('女子姓名'),
    z.object({
      身份与原形: z.string().prefault('待查明'),
      年龄与体态: z.string().prefault('待观相'),
      品阶: z.enum(['丁品凡姿', '丙品佳丽', '乙品尤物', '甲品绝色']).prefault('丁品凡姿'),
      元阴当量: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 9999)).prefault(30),
      命门与软肋: z.string().prefault('待探明'),
      外貌与身材: z.string().prefault('待细观'),
      衣饰与失守: z.string().prefault('衣冠尚整'),
      名器潜质: z.string().prefault('待实操查验'),
      非人特征: z.string().prefault('无'),
      关系与沉沦度: z.enum(['敌意未服', '羞耻抗拒', '忌惮妥协', '食髓知味', '彻底雌堕']).prefault('羞耻抗拒'),
      调教与留痕记录: z.string().prefault('无'),
      玄阴奴印: z.enum(['无', '已种']).prefault('无'),
      前穴首破: z.enum(['未', '已']).prefault('未'),
      后庭首破: z.enum(['未', '已']).prefault('未'),
      口喉首破: z.enum(['未', '已']).prefault('未'),
      累计贡献元炁: z.coerce.number().transform(v => _.clamp(Math.round(v), 0, 999999)).prefault(0),
      随行状态: z.enum(['在场', '随行']).prefault('在场'),
    }).prefault({}),
  ).prefault({}),
});

export type StatData = z.infer<typeof Schema>;
