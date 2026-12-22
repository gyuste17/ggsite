import React from 'react';
import { getSiteByTenantOrDomain } from '@/lib/sites';
import { notFound } from 'next/navigation';
import RestaurantTemplate from '@/components/templates/RestaurantTemplate';
import ServiceTemplate from '@/components/templates/ServiceTemplate';
import BeautyTemplate from '@/components/templates/BeautyTemplate';

interface Props {
  params: Promise<{ tenant: string }>;
}

export default async function TenantPage({ params }: Props) {
  const resolvedParams = await params;
  const config = getSiteByTenantOrDomain(resolvedParams.tenant);

  if (!config) {
    notFound();
  }

  switch (config.sector) {
    case 'restaurante':
      return <RestaurantTemplate config={config} />;
    case 'servicios':
      return <ServiceTemplate config={config} />;
    case 'belleza':
      return <BeautyTemplate config={config} />;
    default:
      return <ServiceTemplate config={config} />;
  }
}
