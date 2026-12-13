export const Schema = z.object({
  世界: z
    .object({
      当前时间: z.string().catch('永宁十二年 三月初七 子时').prefault('永宁十二年 三月初七 子时'),
      天气: z.string().catch('暴雨倾盆').prefault('暴雨倾盆'),
      当前区域: z.string().catch('城郊荒野与破庙·城西破败土地庙').prefault('城郊荒野与破庙·城西破败土地庙'),
      江湖风闻: z
        .array(z.string().catch(''))
        .transform(list => list.filter(item => item.trim().length > 0))
        .catch([])
        .prefault([]),
      行动选项: z
        .array(z.string().catch(''))
        .transform(list => list.filter(item => item.trim().length > 0))
        .catch([])
        .prefault([]),
    })
    .prefault({}),

  主角: z
    .object({
      捉妖境界: z
        .enum(['引气入门', '凝阴小成', '镇煞通玄', '化阴御妖', '玄阴大成', '破妄宗师', '万阴之主'])
        .catch('引气入门')
        .prefault('引气入门'),
      当前阴气: z.coerce
        .number()
        .catch(0)
        .transform(v => Math.max(0, v))
        .prefault(0),
      突破所需阴气: z.coerce
        .number()
        .catch(300)
        .transform(v => Math.max(1, v))
        .prefault(300),
      银两: z.coerce
        .number()
        .catch(0)
        .transform(v => Math.max(0, v))
        .prefault(0),
      掌握术法: z
        .array(z.string().catch(''))
        .transform(list => list.filter(item => item.trim().length > 0))
        .catch([])
        .prefault([]),
      随身行囊: z
        .record(z.string().describe('物品名'), z.string().catch('').prefault(''))
        .catch({})
        .prefault({}),
    })
    .prefault({}),

  委托与情报: z
    .object({
      进行中事项: z
        .record(
          z.string().describe('事件名'),
          z
            .object({
              来源: z.string().catch('未知').prefault('未知'),
              目标: z.string().catch('待明').prefault('待明'),
              承诺报酬: z.string().catch('待定').prefault('待定'),
              进展: z.string().catch('未开始').prefault('未开始'),
            })
            .catch({
              来源: '未知',
              目标: '待明',
              承诺报酬: '待定',
              进展: '未开始',
            })
            .prefault({}),
        )
        .catch({})
        .prefault({}),
    })
    .prefault({}),

  采阴花名册: z
    .object({
      录册女子: z
        .record(
          z.string().describe('女子姓名'),
          z
            .object({
              身份与原形: z.string().catch('未知').prefault('未知'),
              年龄与体态: z.string().catch('待查').prefault('待查'),
              关系与沉沦度: z.string().catch('初识').prefault('初识'),
              前穴首破: z.boolean().catch(false).prefault(false),
              后庭首破: z.boolean().catch(false).prefault(false),
              口喉首破: z.boolean().catch(false).prefault(false),
              累计贡献阴气: z.coerce
                .number()
                .catch(0)
                .transform(v => Math.max(0, v))
                .prefault(0),
              状态备注: z.string().catch('无').prefault('无'),
            })
            .catch({
              身份与原形: '未知',
              年龄与体态: '待查',
              关系与沉沦度: '初识',
              前穴首破: false,
              后庭首破: false,
              口喉首破: false,
              累计贡献阴气: 0,
              状态备注: '无',
            })
            .prefault({}),
        )
        .catch({})
        .prefault({}),
    })
    .prefault({}),
});

export type StatData = z.infer<typeof Schema>;
