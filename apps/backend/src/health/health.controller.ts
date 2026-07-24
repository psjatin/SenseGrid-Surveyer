import { Controller, Get } from "@nestjs/common";
import { ApiOkResponse, ApiTags } from "@nestjs/swagger";
import { type HealthResponse } from "@sensegrid/contracts";
import { HealthResponseDto } from "./health.dto";

const SERVICE_NAME = "sensegrid-backend";
const SERVICE_VERSION = process.env.npm_package_version ?? "0.0.0";

@ApiTags("health")
@Controller("health")
export class HealthController {
  @Get()
  @ApiOkResponse({ type: HealthResponseDto })
  check(): HealthResponse {
    return {
      status: "ok",
      service: SERVICE_NAME,
      version: SERVICE_VERSION,
      timestamp: new Date().toISOString(),
    };
  }
}
