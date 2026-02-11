export abstract class SMSSender {
  abstract send(data: { to: string, body: unknown }): Promise<void>
}