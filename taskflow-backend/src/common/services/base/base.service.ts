import { PaginationDto } from "src/common/dto/pagination.dto";
import { Page } from "src/common/types/page.type";

export abstract class BaseService<T> {
  constructor(
    protected readonly delegate: any,
  ) {}

  async findAll(
    paginationDto: PaginationDto,
  ): Promise<Page<T>> {
    const {
      page,
      limit,
    } = paginationDto;

    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.delegate.findMany({
        skip,
        take: limit,
        orderBy: {
          createdAt: 'desc',
        },
      }),

      this.delegate.count(),
    ]);

    return {
      data,
      meta: {
        page,
        limit,
        total,
        totalPages: Math.ceil(total / limit),
      },
    };
  }


  async findOne(
    id: number,
  ): Promise<T | null> {
    return this.delegate.findUnique({
      where: {
        id,
      },
    });
  }


  async create<U>(
    data: U,
  ): Promise<T> {
    return this.delegate.create({
      data,
    });
  }


  async update<U>(
    id: number,
    data: U,
  ): Promise<T> {
    return this.delegate.update({
      where: {
        id,
      },
      data,
    });
  }


  async delete(
    id: number,
  ): Promise<T> {
    return this.delegate.delete({
      where: {
        id,
      },
    });
  }
}