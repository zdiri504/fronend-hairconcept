import {
  RecommendationPayload,
} from "@/services/recommendationService";

type RecommendationsPanelProps = {
  recommendations: RecommendationPayload;
};

const RecommendationsPanel = ({ recommendations }: RecommendationsPanelProps) => {
  return (
    <section className="grid gap-6 lg:grid-cols-3">
      <article className="rounded-2xl border border-border bg-card p-6 space-y-3">
        <h2 className="text-xl font-semibold">Services recommandés</h2>
        <p className="text-xs text-muted-foreground">
          Visites enregistrées: {recommendations.profile.visitCount}
        </p>
        <div className="space-y-3">
          {recommendations.personalizedServices.length === 0 ? (
            <p className="text-sm text-muted-foreground">Pas encore de recommandations personnalisées.</p>
          ) : (
            recommendations.personalizedServices.map((service) => (
              <div key={service.serviceId} className="rounded-md border border-border p-3">
                <p className="font-medium">{service.name}</p>
                <p className="text-xs text-muted-foreground">{service.reason}</p>
              </div>
            ))
          )}
        </div>
      </article>

      <article className="rounded-2xl border border-border bg-card p-6 space-y-3">
        <h2 className="text-xl font-semibold">Packs suggérés</h2>
        <div className="space-y-3">
          {recommendations.packSuggestions.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucun pack suggéré pour le moment.</p>
          ) : (
            recommendations.packSuggestions.map((pack) => (
              <div key={pack.id} className="rounded-md border border-border p-3">
                <p className="font-medium">{pack.name}</p>
                <p className="text-xs text-muted-foreground">{pack.reason}</p>
                <p className="text-sm text-primary">-{pack.discountPercent}%</p>
              </div>
            ))
          )}
        </div>
      </article>

      <article className="rounded-2xl border border-border bg-card p-6 space-y-3">
        <h2 className="text-xl font-semibold">Promotions ciblées</h2>
        <div className="space-y-3">
          {recommendations.promotionSuggestions.length === 0 ? (
            <p className="text-sm text-muted-foreground">Aucune promotion active.</p>
          ) : (
            recommendations.promotionSuggestions.map((promotion) => (
              <div key={promotion.id} className="rounded-md border border-border p-3">
                <p className="font-medium">
                  {promotion.label} ({promotion.code})
                </p>
                <p className="text-xs text-muted-foreground">{promotion.reason}</p>
                <p className="text-sm text-primary">-{promotion.discountPercent}%</p>
              </div>
            ))
          )}
        </div>
      </article>
    </section>
  );
};

export default RecommendationsPanel;
