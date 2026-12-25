export const Schema = z.object({
  世界: z.object({
    日期: z.string(),
    时间段: z.string(),
    当前区域: z.enum(['底层社区', '中产职场', '顶流名利场']),
    当前场景: z.string(),
    当前任务: z.record(
      z.string().describe('任务名'),
      z.object({
        玩法标签: z.string(),
        目标: z.string(),
        阶段: z.string(),
        奖励: z.string(),
      }),
    ),
  }),
  主角: z.object({
    美金: z.coerce.number().transform(value => Math.max(0, value)),
    合欢点: z.coerce.number().transform(value => Math.max(0, value)),
    身份与猎场: z.string(),
    持有能力与物品: z.record(
      z.string().describe('名称'),
      z.object({
        类别: z.string(),
        效果: z.string(),
        状态: z.string(),
      }),
    ),
  }),
  女性: z.record(
    z.string().describe('女性名'),
    z.object({
      评级: z.string(),
      态度阶段: z.coerce.number().transform(value => _.clamp(value, 1, 6)),
      名器开发: z.string(),
      关系: z.string(),
      备注: z.string(),
    }),
  ),
});

export type Schema = z.output<typeof Schema>;
