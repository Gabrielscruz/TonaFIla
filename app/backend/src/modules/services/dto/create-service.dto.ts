export class CreateServiceDto {
  businessId!: number;
  title!: string;
  description?: string;
  imageUrl?: string;
  durationMinutes!: number;
  price!: number;
  hasMaterials?: boolean;
  hasCertificate?: boolean;
}
