import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { CaseStudyTemplate } from '../templates/CaseStudyTemplate';

export function CaseStudy() {
  const { slug } = useParams<{ slug: string }>();
  const [study, setStudy] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadCaseStudy() {
      try {
        const response = await fetch('/data/case-studies.json');
        const data = await response.json();
        const foundStudy = data.studies.find(s => s.slug === slug);
        setStudy(foundStudy || null);
      } catch (error) {
        console.error('Error loading case study:', error);
      } finally {
        setLoading(false);
      }
    }

    loadCaseStudy();
  }, [slug]);

  if (loading) {
    return <div>Loading...</div>;
  }

  if (!study) {
    return <div>Case study not found</div>;
  }

  return <CaseStudyTemplate study={study} />;
}