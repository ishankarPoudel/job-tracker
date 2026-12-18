import { Column, CreateDateColumn, Entity, Index, JoinColumn, ManyToOne, PrimaryGeneratedColumn, type Relation } from "typeorm";
import { User } from "./user";
import type { ApplicationStatus } from "@/lib/constants";


@Entity("applications")
export class Application{
    @PrimaryGeneratedColumn("uuid")
    id!: string;

     @Index()
    @Column({ type: "uuid", name: "user_id" })
    userId!: string;



   @ManyToOne(() => User, { onDelete: "CASCADE" })
  @JoinColumn({ name: "user_id" })
  user!: Relation<User>;

    @Column({type: "text", })
    company!: string;

    @Column({type: "text", })
    position!: string | null;
    
    @Column({ type: "text", name: "job_url", nullable: true })
jobUrl!: string | null;

@Column({ type: "text", default: "applied" })
status!: ApplicationStatus;

    @Column({type: "text", nullable: true})
    notes!: string | null;

    @Column({type:"date", name: "applied_at", default: ()=> "CURRENT_DATE"})
    appliedAt!: Date;

    @Column({type:"timestamptz", default: () => "now()", name: "status_updated_at"})
    statusUpdatedAt!: Date;

    @CreateDateColumn({ type: "timestamptz", name: "created_at" })
createdAt!: Date;




}