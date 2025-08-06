import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Produto } from "../../produto/produto.entity";
import { IsNotEmpty } from "class-validator";



@Entity('tb_categorias')
export class Categoria {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 120, nullable: false})
    tipo: string;

    @IsNotEmpty()
    @Column({length: 120, nullable: false})
    descricao: string;

    

    @OneToMany(() => Produto, (produto) => produto.categoria) 
    produtos: Produto[];

}