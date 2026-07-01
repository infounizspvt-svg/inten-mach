const form = document.getElementById('recommendationForm');
const results = document.getElementById('results');

const internships = [
  {
    title: 'Product Research Intern',
    company: 'GovLabs',
    domain: 'Research',
    location: 'Delhi',
    tags: ['research', 'communication', 'planning'],
    description: 'Perfect for students who enjoy interviews, feedback, and product thinking.'
  },
  {
    title: 'Data Analytics Intern',
    company: 'Insight Hub',
    domain: 'Analytics',
    location: 'Bengaluru',
    tags: ['analytics', 'excel', 'reporting'],
    description: 'Good fit for students who like numbers, dashboards, and data stories.'
  },
  {
    title: 'Operations Support Intern',
    company: 'PMO Connect',
    domain: 'Operations',
    location: 'Mumbai',
    tags: ['operations', 'leadership', 'coordination'],
    description: 'Ideal for organized students who enjoy coordination and execution.'
  },
  {
    title: 'Design Strategy Intern',
    company: 'UXStart',
    domain: 'Design',
    location: 'Hyderabad',
    tags: ['design', 'research', 'communication'],
    description: 'Best for students who enjoy user experience and creative problem solving.'
  }
];

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = document.getElementById('name').value.trim();
  const skills = document.getElementById('skills').value
    .split(',')
    .map((item) => item.trim().toLowerCase())
    .filter(Boolean);
  const domain = document.getElementById('domain').value.trim().toLowerCase();
  const location = document.getElementById('location').value.trim().toLowerCase();

  if (!name || skills.length === 0) {
    results.innerHTML = '<p class="muted">Please enter your name and at least one skill.</p>';
    return;
  }

  const recommendations = getRecommendations({ skills, domain, location });
  results.innerHTML = recommendations.map(createCard).join('');
});

function getRecommendations(profile) {
  const scored = internships
    .map((item) => {
      let score = 0;

      item.tags.forEach((tag) => {
        if (profile.skills.includes(tag.toLowerCase())) {
          score += 2;
        }
      });

      if (profile.domain && item.domain.toLowerCase().includes(profile.domain)) {
        score += 2;
      }

      if (profile.location && item.location.toLowerCase().includes(profile.location)) {
        score += 1;
      }

      return { ...item, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  if (scored.length) {
    return scored;
  }

  return [
    {
      title: 'General Internship Match',
      company: 'Open Opportunities',
      domain: 'Any',
      location: 'Remote',
      description: 'Try a few more related skills such as research, analytics, or communication.',
      score: 0
    }
  ];
}

function createCard(item) {
  return `
    <article class="result-item">
      <h3>${item.title}</h3>
      <p><strong>${item.company}</strong> • ${item.domain} • ${item.location}</p>
      <p>${item.description}</p>
    </article>
  `;
}
