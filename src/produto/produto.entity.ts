import { Column, Entity, ManyToMany, PrimaryGeneratedColumn} from "typeorm";
import { IsNotEmpty } from "class-validator";
import { Categoria } from "../categoria/entities/categoria.entity";
import { BeforeUpdate } from "typeorm";



@Entity('tb_produtos')
export class Produto {

    @PrimaryGeneratedColumn()
    id: number;

    @IsNotEmpty()
    @Column({length: 120, nullable: false})
    nome: string;

    @IsNotEmpty()
    @Column({length: 120, nullable: false})
    descricao: string;

    @IsNotEmpty()
    @Column({type:'decimal', nullable: true})
    preco: number;

    
    @Column({type: 'date', nullable: true,})
    dataLancamento: Date;

    @BeforeUpdate()
    updateDate() {
        this.dataLancamento = new Date();
    }

    @IsNotEmpty()
    @Column({default: true})
    disponibilidade: boolean;

    @ManyToMany(() => Categoria, (categoria) => categoria.produtos)
    categoria: Categoria;

}