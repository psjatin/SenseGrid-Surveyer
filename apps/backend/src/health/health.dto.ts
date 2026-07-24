import { ApiProperty } from "@nestjs/swagger";

/**
 * OpenAPI/Swagger DTO mirroring `healthResponseSchema` from @sensegrid/contracts.
 * The zod schema is the source of truth; this class exists only so NestJS can
 * emit an accurate OpenAPI document for the `/api/docs` reference. TS clients
 * consume the zod schema directly rather than generated models.
 */
export class HealthResponseDto {
  @ApiProperty({ enum: ["ok"], example: "ok" })
  status!: "ok";

  @ApiProperty({ example: "sensegrid-backend" })
  service!: string;

  @ApiProperty({ example: "0.0.0" })
  version!: string;

  @ApiProperty({ format: "date-time" })
  timestamp!: string;
}
