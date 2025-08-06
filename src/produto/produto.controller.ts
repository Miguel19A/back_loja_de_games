import { Body, Controller, Post } from "@nestjs/common";
import { Produto } from "./produto.entity";
import { ProdutoService } from "./produto.service";


@Controller('/produtos')
export class ProdutoController {
   constructor(private readonly produtoService: ProdutoService ) {}

   @Post()
   create(@Body() produto: Produto): Promise<Produto> {
      return this.produtoService.create(produto);
   }
   
}