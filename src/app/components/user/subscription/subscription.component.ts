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
      // Create a simple invoice text
      const invoiceContent = `
        FACTURE - GYMLY
        =================
        
        Numéro d'abonnement: ${this.subscription.subscriptionNumber}
        Type: ${this.subscription.type}
        Discipline: ${this.subscription.discipline}
        Prix: ${this.subscription.price} MAD
        Date de début: ${new Date(this.subscription.startDate).toLocaleDateString('fr-FR')}
        Date de fin: ${new Date(this.subscription.endDate).toLocaleDateString('fr-FR')}
        
        Merci pour votre confiance!
      `;
      
      // Create a blob and download
      const blob = new Blob([invoiceContent], { type: 'text/plain' });
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `facture-${this.subscription.subscriptionNumber}.txt`;
      link.click();
      window.URL.revokeObjectURL(url);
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

