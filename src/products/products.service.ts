import { HttpStatus, Injectable, Logger } from '@nestjs/common';

import { RpcException } from '@nestjs/microservices';
import { InjectRepository } from '@nestjs/typeorm';

import { Repository } from 'typeorm';

import { CreateProductDto, UpdateProductDto } from '@products/dto';
import { Product } from '@products/entities';
import { PaginationDto } from '@src/common/dto';

@Injectable()
export class ProductsService {
  constructor(
    private readonly _logger: Logger,
    @InjectRepository(Product)
    private readonly _productRepository: Repository<Product>,
  ) {}

  create(createProductDto: CreateProductDto) {
    this._logger.log(`Creating product with name: ${createProductDto.name}`);
    return 'This action adds a new product';
  }

  async findAll(paginationDto: PaginationDto) {
    const { limit, skip } = paginationDto;

    const [products, total] = await this._productRepository
      .createQueryBuilder('product')
      .offset(skip)
      .limit(limit)
      .getManyAndCount();

    const totalPages = Math.ceil(total / limit!);
    const hasPreviousPage = paginationDto.page! > 1;
    const hasNextPage = paginationDto.page! < totalPages;
    this._logger.log(
      `Retrieved products - Page: ${paginationDto.page}, Limit: ${paginationDto.limit}, Total Pages: ${totalPages}`,
    );

    return {
      data: products,
      metadata: {
        total,
        totalPages,
        page: paginationDto.page,
        limit: paginationDto.limit,
        hasPreviousPage,
        hasNextPage,
      },
    };
  }

  async findOne(id: string): Promise<Product> {
    const product = await this._productRepository.findOneBy({ id });

    if (!product) {
      this._logger.warn(`Product with id ${id} not found`);
      throw new RpcException({
        status: HttpStatus.NOT_FOUND,
        message: `Product with id ${id} not found`,
      });
    }

    this._logger.log(`Retrieved product with id ${id}`);
    return product;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    this._logger.log(`Updated product with name ${updateProductDto.name}`);
    return `This action updates a #${id} product`;
  }

  remove(id: string) {
    return `This action removes a #${id} product`;
  }
}
