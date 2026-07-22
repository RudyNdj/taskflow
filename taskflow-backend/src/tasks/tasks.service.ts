import { Task } from "@generated/prisma/client";
import { Injectable } from "@nestjs/common";
import { BaseService } from "src/common/services/base/base.service";
import { PrismaService } from "src/prisma/prisma.service";

@Injectable()
export class TasksService extends BaseService<Task> {

  constructor(
    prisma: PrismaService,
  ) {
    super(prisma.task);
  }

}