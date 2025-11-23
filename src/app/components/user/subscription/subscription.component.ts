import { Component, OnInit } from '@angular/core';
import { DataService } from '../../../services/data.service';
import { AuthService } from '../../../services/auth.service';
import { Subscription, SubscriptionType, Discipline } from '../../../models/subscription.model';

@Component({
  selector: 'app-user-subscription',
  standalone: false,
  templateUrl: './subscription.component.html',
  styleUrl: './subscription.component.scss'
})
export class UserSubscriptionComponent implements OnInit {
  subscription: Subscription | null = null;
  showPurchaseForm: boolean = false;
  selectedType: SubscriptionType = SubscriptionType.MONTHLY;
  selectedDiscipline: Discipline = Discipline.FITNESS;

  constructor(
    private dataService: DataService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (user?.subscriptionId) {
      this.dataService.getSubscriptions().subscribe(subs => {
        this.subscription = subs.find(s => s.id === user.subscriptionId) || null;
      });
    }
  }

  purchaseSubscription(): void {
    // Implementation for purchasing subscription
    this.showPurchaseForm = true;
  }

  downloadInvoice(): void {
    if (this.subscription) {
      // Create HTML content for PDF
      const htmlContent = `
        <!DOCTYPE html>
        <html>
        <head>
          <meta charset="UTF-8">
          <title>Facture ${this.subscription.subscriptionNumber}</title>
          <style>
            body { font-family: Arial, sans-serif; padding: 40px; }
            .header { text-align: center; margin-bottom: 30px; }
            .header h1 { color: #0d6efd; margin: 0; }
            .invoice-details { margin: 30px 0; }
            .detail-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid #eee; }
            .detail-label { font-weight: bold; color: #666; }
            .detail-value { color: #333; }
            .total { margin-top: 20px; padding-top: 20px; border-top: 2px solid #0d6efd; }
            .total .amount { font-size: 24px; font-weight: bold; color: #0d6efd; }
            .footer { margin-top: 40px; text-align: center; color: #999; font-size: 12px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h1>GYMLY</h1>
            <p>Facture d'abonnement</p>
          </div>
          <div class="invoice-details">
            <div class="detail-row">
              <span class="detail-label">Numéro d'abonnement:</span>
              <span class="detail-value">${this.subscription.subscriptionNumber}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Reçu:</span>
              <span class="detail-value">${this.subscription.receipt}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Type:</span>
              <span class="detail-value">${this.subscription.type}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Discipline:</span>
              <span class="detail-value">${this.subscription.discipline}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date de début:</span>
              <span class="detail-value">${new Date(this.subscription.startDate).toLocaleDateString('fr-FR')}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Date de fin:</span>
              <span class="detail-value">${new Date(this.subscription.endDate).toLocaleDateString('fr-FR')}</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Durée:</span>
              <span class="detail-value">${this.subscription.duration} mois</span>
            </div>
            <div class="detail-row">
              <span class="detail-label">Code:</span>
              <span class="detail-value">${this.subscription.code}</span>
            </div>
            <div class="total">
              <div class="detail-row">
                <span class="detail-label">Montant total:</span>
                <span class="amount">${this.subscription.price} TND</span>
              </div>
            </div>
          </div>
          <div class="footer">
            <p>Merci pour votre confiance !</p>
            <p>Gymly - Votre salle de sport</p>
            <p>Date d'émission: ${new Date().toLocaleDateString('fr-FR')}</p>
          </div>
        </body>
        </html>
      `;
      
      // Create a blob and download
      const blob = new Blob([htmlContent], { type: 'text/html' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `facture-${this.subscription.subscriptionNumber}.html`;
      link.click();
      window.URL.revokeObjectURL(url);
      
      // Also open print dialog for PDF
      setTimeout(() => {
        const printWindow = window.open(url, '_blank');
        if (printWindow) {
          printWindow.onload = () => {
            printWindow.print();
          };
        }
      }, 100);
    }
  }

  renewSubscription(): void {
    if (this.subscription) {
      // Show a message or redirect to purchase
      alert('Fonctionnalité de renouvellement à venir. Vous serez redirigé vers la page d\'achat.');
      this.showPurchaseForm = true;
    }
  }
}

