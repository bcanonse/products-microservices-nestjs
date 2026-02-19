import { Injectable, Logger } from '@nestjs/common';

import { CreateProductDto, UpdateProductDto } from '@products/dto';
import { PaginationDto } from '@src/common/dto';

@Injectable()
export class ProductsService {
  constructor(private readonly _logger: Logger) {}

  create(createProductDto: CreateProductDto) {
    this._logger.log(`Creating product with name: ${createProductDto.name}`);
    return 'This action adds a new product';
  }

  findAll(paginationDto: PaginationDto) {
    this._logger.log(
      `Finding all products with pagination: ${JSON.stringify(paginationDto)}`,
    );
    return `This action returns all products`;
  }

  findOne(id: string) {
    return `This action returns a #${id} product`;
  }

  update(id: string, updateProductDto: UpdateProductDto) {
    this._logger.log(`Updated product with name ${updateProductDto.name}`);
    return `This action updates a #${id} product`;
  }

  remove(id: string) {
    return `This action removes a #${id} product`;
  }
}
