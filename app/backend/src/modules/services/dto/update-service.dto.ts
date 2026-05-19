import { CreateServiceDto } from './create-service.dto';

export class UpdateServiceDto {
  businessId?: number;
  title?: string;
  description?: string;
  imageUrl?: string;
  durationMinutes?: number;
  price?: number;
  hasMaterials?: boolean;
  hasCertificate?: boolean;
}
