export const Schema = z.object({
  世界: z.object({
    日期时间: z.string(),
    当前区域: z.enum([
      '富人山庄区',
      '商业金融区',
      '网红海滩区',
      '夜店娱乐区',
      '好卖坞影视',
      '洛圣都校区',
      '中产社区',
      '底层街区',
    ]),
  }),
  主角: z.object({
    金钱: z.coerce.number().transform(value => _.clamp(value, 0, 999999999)),
    合欢点: z.coerce.number().transform(value => _.clamp(value, 0, 9999999)),
    商城已兑换: z.record(
      z.string().describe('名称'),
      z.object({
        类别: z.string(),
        效果: z.string(),
      }),
    ),
  }),
  小魅: z.object({
    当前形态: z.enum(['虚影', '实体化']),
    实体化进度: z.coerce.number().transform(value => _.clamp(value, 0, 100)),
  }),
  已接触女性: z.record(
    z.string().describe('女性姓名'),
    z.object({
      评级: z.enum(['S', 'A', 'B', 'C']),
      外貌与身份: z.string(),
      名器: z.string(),
      穿孔: z.string(),
      性经验: z.string(),
      弱点: z.string(),
      好感度: z.coerce.number().transform(value => _.clamp(value, 0, 100)),
      堕落值: z.coerce.number().transform(value => _.clamp(value, 0, 100)),
      当前任务: z.string(),
    }),
  ),
});

export type Schema = z.output<typeof Schema>;
