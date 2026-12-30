import type { DesignPattern } from "@/types/pattern";

export const patterns: DesignPattern[] = [
  {
    slug: "singleton",
    title: "Singleton",
    category: "creational",
    difficulty: "Facile",
    summary:
      "Le Singleton garantit qu'une classe ne possède qu'une seule instance et fournit un point d'accès commun à cette instance.",
    problem:
      "Plusieurs instances d'un même service partagé peuvent créer des états incohérents ou gaspiller des ressources. Par exemple, plusieurs loggers écrivant vers la même destination compliquent la gestion des journaux.",
    solution:
      "La classe contrôle elle-même sa création : son constructeur est privé et une méthode statique renvoie toujours l'instance conservée.",
    pros: [
      "Garantit une instance unique pendant l'exécution du programme.",
      "Offre un accès centralisé à un service partagé.",
      "Permet une création différée de l'instance.",
    ],
    cons: [
      "Introduit un état global qui peut rendre les dépendances moins visibles.",
      "Peut compliquer l'isolation des tests et le remplacement de l'implémentation.",
      "N'est pas adapté lorsque plusieurs configurations ou instances sont nécessaires.",
    ],
    useCases: [
      "Un logger ou un registre de configuration partagé.",
      "Un gestionnaire de ressources dont l'initialisation est coûteuse.",
      "Un cache en mémoire unique dans une application de petite taille.",
    ],
    codeExample: `class Logger {
  private static instance: Logger | undefined;

  private constructor() {}

  static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }

    return Logger.instance;
  }

  info(message: string): void {
    console.info(\`[INFO] \${message}\`);
  }
}

const logger = Logger.getInstance();
logger.info("Application démarrée");`,
  },
  {
    slug: "factory-method",
    title: "Factory Method",
    category: "creational",
    difficulty: "Intermédiaire",
    summary:
      "Factory Method délègue à des sous-classes la création d'objets, tout en laissant le code client travailler avec une abstraction.",
    problem:
      "Lorsque le code client construit directement différentes implémentations, il devient dépendant de leurs classes concrètes. Ajouter un nouveau type de produit oblige alors à modifier les endroits qui le créent.",
    solution:
      "Une classe créatrice expose une méthode de fabrique abstraite. Les créateurs spécialisés choisissent le produit concret, tandis que le reste du code utilise l'interface du produit.",
    pros: [
      "Sépare la logique de création de l'utilisation des objets.",
      "Facilite l'ajout de nouveaux produits sans changer le code client.",
      "Réduit le couplage aux classes concrètes.",
    ],
    cons: [
      "Ajoute des classes et des niveaux d'indirection.",
      "Peut être excessif si la création ne varie jamais.",
      "La hiérarchie des créateurs peut grandir avec celle des produits.",
    ],
    useCases: [
      "Créer des notifications selon le canal choisi.",
      "Instancier des connecteurs vers différents fournisseurs.",
      "Fournir plusieurs implémentations d'un service selon l'environnement.",
    ],
    codeExample: `interface Notification {
  send(message: string): void;
}

class EmailNotification implements Notification {
  send(message: string): void {
    console.log(\`E-mail envoyé : \${message}\`);
  }
}

class SmsNotification implements Notification {
  send(message: string): void {
    console.log(\`SMS envoyé : \${message}\`);
  }
}

abstract class NotificationCreator {
  protected abstract createNotification(): Notification;

  notify(message: string): void {
    const notification = this.createNotification();
    notification.send(message);
  }
}

class EmailNotificationCreator extends NotificationCreator {
  protected createNotification(): Notification {
    return new EmailNotification();
  }
}

class SmsNotificationCreator extends NotificationCreator {
  protected createNotification(): Notification {
    return new SmsNotification();
  }
}

const creator: NotificationCreator = new EmailNotificationCreator();
creator.notify("Votre commande est expédiée.");`,
  },
  {
    slug: "adapter",
    title: "Adapter",
    category: "structural",
    difficulty: "Facile",
    summary:
      "Adapter fait collaborer des interfaces incompatibles en convertissant les appels d'une interface vers une autre attendue par le client.",
    problem:
      "Un service existant ou une bibliothèque tierce expose une interface différente de celle utilisée par l'application. Modifier directement ce code externe est parfois impossible ou risqué.",
    solution:
      "Un adaptateur implémente l'interface attendue par l'application, contient l'objet incompatible et traduit les appels et les données entre les deux formats.",
    pros: [
      "Réutilise des classes existantes sans les modifier.",
      "Isole les détails d'une API externe du reste de l'application.",
      "Permet de remplacer plus facilement le fournisseur derrière l'adaptateur.",
    ],
    cons: [
      "Ajoute une couche supplémentaire à maintenir.",
      "Une conversion trop complexe peut signaler que les abstractions sont mal alignées.",
      "Chaque nouvelle API incompatible peut nécessiter un adaptateur distinct.",
    ],
    useCases: [
      "Connecter une ancienne API de paiement à une interface récente.",
      "Normaliser les réponses de plusieurs services tiers.",
      "Intégrer progressivement du code historique dans une nouvelle architecture.",
    ],
    codeExample: `interface PaymentProcessor {
  pay(amountInEuros: number): void;
}

class LegacyPaymentGateway {
  makePayment(amountInCents: number): void {
    console.log(\`Paiement historique : \${amountInCents} centimes\`);
  }
}

class LegacyPaymentAdapter implements PaymentProcessor {
  constructor(private readonly gateway: LegacyPaymentGateway) {}

  pay(amountInEuros: number): void {
    const amountInCents = Math.round(amountInEuros * 100);
    this.gateway.makePayment(amountInCents);
  }
}

const processor: PaymentProcessor = new LegacyPaymentAdapter(
  new LegacyPaymentGateway(),
);
processor.pay(19.99);`,
  },
  {
    slug: "decorator",
    title: "Decorator",
    category: "structural",
    difficulty: "Intermédiaire",
    summary:
      "Decorator ajoute des responsabilités à un objet en l'enveloppant dans un autre objet qui respecte la même interface.",
    problem:
      "Les sous-classes peuvent multiplier les combinaisons de fonctionnalités et rendre une hiérarchie difficile à faire évoluer. Modifier la classe d'origine n'est pas toujours possible ou souhaitable.",
    solution:
      "Chaque décorateur implémente la même interface que l'objet décoré, lui délègue le comportement de base et ajoute sa propre fonctionnalité avant ou après cette délégation.",
    pros: [
      "Compose les comportements à l'exécution sans créer une sous-classe par combinaison.",
      "Respecte l'interface de l'objet décoré et peut être appliqué progressivement.",
      "Garde chaque responsabilité additionnelle dans une classe distincte.",
    ],
    cons: [
      "L'ordre d'imbrication peut modifier le résultat.",
      "Une longue chaîne de décorateurs peut être difficile à comprendre et à déboguer.",
      "Le type concret de l'objet peut devenir moins évident pour le code client.",
    ],
    useCases: [
      "Ajouter des garnitures ou des options à un produit configurable.",
      "Composer compression, chiffrement et journalisation autour d'un flux.",
      "Ajouter des fonctionnalités transversales à un service sans modifier sa classe.",
    ],
    codeExample: `interface Beverage {
  description(): string;
  cost(): number;
}

class Espresso implements Beverage {
  description(): string {
    return "Espresso";
  }

  cost(): number {
    return 2.5;
  }
}

class MilkDecorator implements Beverage {
  constructor(private readonly beverage: Beverage) {}

  description(): string {
    return \`\${this.beverage.description()} avec lait\`;
  }

  cost(): number {
    return this.beverage.cost() + 0.5;
  }
}

const coffee: Beverage = new MilkDecorator(new Espresso());
console.log(coffee.description());
console.log(coffee.cost());`,
  },
  {
    slug: "observer",
    title: "Observer",
    category: "behavioral",
    difficulty: "Intermédiaire",
    summary:
      "Observer définit une relation un-à-plusieurs : un sujet avertit ses abonnés lorsqu'un événement ou un changement d'état survient.",
    problem:
      "Plusieurs parties de l'application doivent réagir à un événement, mais faire dépendre directement l'émetteur de chacune d'elles crée un couplage fort.",
    solution:
      "Le sujet maintient une liste d'observateurs qui peuvent s'abonner ou se désabonner. Lorsqu'un événement se produit, le sujet notifie les abonnés sans connaître leurs détails internes.",
    pros: [
      "Découple l'émetteur d'événements de ses consommateurs.",
      "Permet d'ajouter ou retirer des réactions sans changer le sujet.",
      "Convient aux notifications et aux mises à jour diffusées à plusieurs vues.",
    ],
    cons: [
      "L'ordre et le moment des notifications peuvent être difficiles à suivre.",
      "Des abonnements oubliés peuvent conserver des références ou déclencher des traitements inutiles.",
      "Une notification synchrone et lente peut ralentir l'émetteur.",
    ],
    useCases: [
      "Mettre à jour plusieurs vues après une modification de données.",
      "Diffuser des événements métier à des services indépendants.",
      "Réagir aux changements d'état d'un formulaire ou d'un modèle.",
    ],
    codeExample: `type Observer = (headline: string) => void;

class NewsPublisher {
  private readonly observers = new Set<Observer>();

  subscribe(observer: Observer): () => void {
    this.observers.add(observer);
    return () => this.observers.delete(observer);
  }

  publish(headline: string): void {
    for (const observer of this.observers) {
      observer(headline);
    }
  }
}

const publisher = new NewsPublisher();
const unsubscribe = publisher.subscribe((headline) => {
  console.log(\`Notification reçue : \${headline}\`);
});

publisher.publish("Une nouvelle version est disponible.");
unsubscribe();`,
  },
  {
    slug: "strategy",
    title: "Strategy",
    category: "behavioral",
    difficulty: "Facile",
    summary:
      "Strategy regroupe des algorithmes interchangeables derrière une interface commune et permet de choisir le comportement à utiliser.",
    problem:
      "Une classe qui contient de nombreuses variantes d'un même calcul finit par accumuler des conditions et devient difficile à étendre ou à tester.",
    solution:
      "Chaque variante devient une stratégie concrète implémentant la même interface. Le contexte délègue le calcul à la stratégie courante, remplaçable sans modifier le contexte.",
    pros: [
      "Élimine les conditions répétées pour choisir un algorithme.",
      "Ajoute de nouvelles variantes sans modifier le contexte.",
      "Permet de tester chaque stratégie indépendamment.",
    ],
    cons: [
      "Chaque stratégie nécessite généralement une classe ou un module supplémentaire.",
      "Le code client doit connaître les stratégies disponibles pour en sélectionner une.",
      "Peut être superflu quand il n'existe qu'un seul comportement stable.",
    ],
    useCases: [
      "Calculer les frais selon le mode de livraison choisi.",
      "Choisir un algorithme de tarification ou de remise.",
      "Sélectionner un mode de tri, de compression ou d'authentification.",
    ],
    codeExample: `interface ShippingStrategy {
  calculateCost(weightInKg: number): number;
}

class StandardShipping implements ShippingStrategy {
  calculateCost(weightInKg: number): number {
    return 4 + weightInKg * 1.2;
  }
}

class ExpressShipping implements ShippingStrategy {
  calculateCost(weightInKg: number): number {
    return 10 + weightInKg * 2;
  }
}

class Checkout {
  constructor(private shippingStrategy: ShippingStrategy) {}

  setShippingStrategy(strategy: ShippingStrategy): void {
    this.shippingStrategy = strategy;
  }

  shippingCost(weightInKg: number): number {
    return this.shippingStrategy.calculateCost(weightInKg);
  }
}

const checkout = new Checkout(new StandardShipping());
console.log(checkout.shippingCost(2));

checkout.setShippingStrategy(new ExpressShipping());
console.log(checkout.shippingCost(2));`,
  },
];
