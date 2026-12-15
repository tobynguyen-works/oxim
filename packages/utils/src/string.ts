import { ByteSize } from 'effect'

export const formatBytes = (input: number | bigint) =>
  ByteSize.format(ByteSize.bytes(input), { system: 'decimal' })
