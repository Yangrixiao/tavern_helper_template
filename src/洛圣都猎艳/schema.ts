export const Schema = z.object({
  世界: z
    .object({
      当前时间: z.string().prefault('2025年06月14日 星期六 19:30'),
      当前地点: z.string().prefault('平民区与海滩社区-廉价汽车旅馆单间'),
    })
    .prefault({}),
  主角: z
    .object({
      美金: z.coerce
        .number()
        .transform(value => _.clamp(value, 0, 99999999))
        .prefault(200),
      合欢点: z.coerce
        .number()
        .transform(value => _.clamp(value, 0, 99999999))
        .prefault(0),
      社会身份与猎场: z.array(z.string()).prefault(['刚落地洛圣都的草根青年']),
      已拥能力与道具: z
        .record(
          z.string().describe('能力或道具名'),
          z.object({
            分类: z.enum(['技能', '药品', '权柄', '物品', '知识', '情报']).prefault('物品'),
            效果与状态: z.string().prefault(''),
          }),
        )
        .prefault({}),
    })
    .prefault({}),
  任务板: z
    .object({
      当前任务: z
        .record(
          z.string().describe('任务名'),
          z.object({
            目标特征: z.string().prefault(''),
            玩法要求: z.string().prefault(''),
            美金奖励: z.coerce.number().prefault(0),
            进度: z.enum(['进行中', '已完成']).prefault('进行中'),
            解锁专属货位: z.string().prefault(''),
          }),
        )
        .prefault({}),
    })
    .prefault({}),
  商城: z
    .record(
      z.enum(['常规货位', '任务专属货位']),
      z
        .record(
          z.string().describe('商品名'),
          z.object({
            分类: z.enum(['技能', '药品', '权柄', '物品', '知识', '情报']).prefault('物品'),
            合欢点价格: z.coerce.number().prefault(0),
            效果简介: z.string().prefault(''),
          }),
        )
        .prefault({}),
    )
    .prefault({
      常规货位: {},
      任务专属货位: {},
    }),
  后宫档案: z
    .record(
      z.string().describe('女性姓名'),
      z.object({
        综合评级: z.enum(['S', 'A', 'B', 'C']).prefault('C'),
        阶层与职业: z.string().prefault(''),
        名器与开发阶段: z.string().prefault(''),
        态度阶段: z
          .enum(['警惕抗拒', '礼貌疏离', '动摇试探', '顺从迎合', '沉沦依赖', '彻底驯服'])
          .prefault('礼貌疏离'),
        关系备注: z.string().prefault(''),
      }),
    )
    .prefault({}),
});

export type Schema = z.output<typeof Schema>;
