import { Injectable } from "@nestjs/common";
import { Produto } from "./produto.entity";
import { DeleteResult, Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";





@Injectable()
export class ProdutoService {
        constructor(
        @InjectRepository(Produto)
         private produtoRepository: Repository<Produto>
    ) {}

    async create(produto: Produto): Promise<Produto> {
        const produtoCriado = this.produtoRepository.create(produto);
        return await this.produtoRepository.save(produtoCriado);
    }

    async update(produto: Produto): Promise<Produto> {
        const produtoAtualizado = await this.produtoRepository.save(produto);
        return await this.produtoRepository.save(produtoAtualizado);
    }

    async delete(id: number): Promise<DeleteResult> {
        return await this.produtoRepository.delete(id);
    }


}





