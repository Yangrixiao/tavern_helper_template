export const Schema = z
  .object({
    世界: z
      .object({
        日期: z.string().prefault('待初始化'),
        时间: z.string().prefault('待初始化'),
        当前地点: z.string().prefault('待初始化'),
        当前状态: z.enum(['日常', '谈判', '拍摄中', '直播中']).catch('日常').prefault('日常'),
      })
      .prefault({}),
    博主账号: z
      .object({
        现金余额: z.coerce
          .number()
          .transform((v) => _.clamp(v, 0, 9999999))
          .catch(0)
          .prefault(0),
        粉丝数: z.coerce
          .number()
          .transform((v) => _.clamp(v, 0, 9999999))
          .catch(0)
          .prefault(0),
        VIP订阅数: z.coerce
          .number()
          .transform((v) => _.clamp(v, 0, 9999999))
          .catch(0)
          .prefault(0),
        频道口碑: z.string().prefault('待初始化'),
        已发布作品: z.array(z.string()).prefault([]),
        直播间状态: z
          .object({
            是否开播: z.boolean().catch(false).prefault(false),
            在线人数: z.coerce
              .number()
              .transform((v) => _.clamp(v, 0, 9999999))
              .catch(0)
              .prefault(0),
            本场打赏: z.coerce
              .number()
              .transform((v) => _.clamp(v, 0, 9999999))
              .catch(0)
              .prefault(0),
            当前点单: z.string().prefault('无'),
          })
          .prefault({}),
      })
      .prefault({}),
    情报网: z
      .object({
        线上自荐: z.array(z.string()).prefault([]),
        负债线索: z.array(z.string()).prefault([]),
        校园八卦: z.array(z.string()).prefault([]),
        掉马风险: z.coerce
          .number()
          .transform((v) => _.clamp(v, 0, 100))
          .catch(0)
          .prefault(0),
      })
      .prefault({}),
    女伴花名册: z
      .record(
        z.string().describe('女伴姓名'),
        z
          .object({
            身份与年龄: z.string().prefault('待初始化'),
            外形与特征: z.string().prefault('待初始化'),
            苦主状态: z.string().prefault('无'),
            隐私协议: z.string().prefault('未签约'),
            配合度: z.coerce
              .number()
              .transform((v) => _.clamp(v, 0, 100))
              .catch(0)
              .prefault(0),
            沉沦度: z.coerce
              .number()
              .transform((v) => _.clamp(v, 0, 100))
              .catch(0)
              .prefault(0),
            开发记录: z.string().prefault('尚未开发'),
            个人掉马风险: z.coerce
              .number()
              .transform((v) => _.clamp(v, 0, 100))
              .catch(0)
              .prefault(0),
          })
          .prefault({}),
      )
      .prefault({}),
  });

export type SchemaType = z.infer<typeof Schema>;
