const state = {
  currentUser: null,
  editingJobId: null,
  userType: 'candidate',
  jobs: [
    {
      id: 'job-1',
      title: 'Recepcionista',
      company: 'Clínica Saúde Caxias',
      location: 'Rua 14 de maio, Seriem',
      type: 'CLT',
      salary: 'R$1.512',
      publishDate: '2025-05-12',
      deadline: '2025-06-14',
      description: 'Recepcionista para clínica médica. Responsabilidades incluem agendamento de consultas, atendimento ao paciente e organização de documentos.',
      requirements: ['Ensino médio completo', 'Boa comunicação', 'Conhecimentos básicos em informática'],
      responsibilities: ['Atender clientes', 'Organizar agenda', 'Manter prontuários atualizados'],
      status: 'Ativa',
      companyId: 'comp-1',
    },
    {
      id: 'job-2',
      title: 'Auxiliar de Cozinha',
      company: 'Restaurante Sabor Local',
      location: 'Rua 25 de Agosto, Centro',
      type: 'CLT',
      salary: 'A combinar',
      publishDate: '2025-05-10',
      deadline: '2025-06-15',
      description: 'Auxiliar de cozinha para ajudar na preparação de alimentos, limpeza e organização da cozinha.',
      requirements: ['Experiência prévia', 'Disponibilidade nos finais de semana'],
      responsibilities: ['Preparar ingredientes', 'Manter limpeza', 'Apoiar o chef'],
      status: 'Ativa',
      companyId: 'comp-1',
    },
    {
      id: 'job-3',
      title: 'Auxiliar Administrativo',
      company: 'Contabilidade Caxias',
      location: 'Rua 12 de abril, Centro',
      type: 'CLT',
      salary: 'R$1.800',
      publishDate: '2025-04-24',
      deadline: '2025-06-04',
      description: 'Auxiliar administrativo para executar atividades de suporte em escritório contábil, como organização de documentos, atendimento telefônico e apoio à equipe.',
      requirements: ['Ensino médio completo', 'Boa comunicação', 'Conhecimentos em Excel'],
      responsibilities: ['Arquivar documentos', 'Atender clientes', 'Organizar planilhas'],
      status: 'Inativa',
      companyId: 'comp-1',
    },
  ],
  applications: [
    {
      id: 'app-1',
      jobId: 'job-1',
      userEmail: 'joao@caxias.com',
      name: 'João Silva',
      date: '12/05/2025',
      status: 'Analisando',
    },
    {
      id: 'app-2',
      jobId: 'job-1',
      userEmail: 'maria@caxias.com',
      name: 'Maria Oliveira',
      date: '13/05/2025',
      status: 'Pendente',
    },
  ],
  users: [
    {
      email: 'joao@caxias.com',
      password: '123456',
      type: 'candidate',
      name: 'João Silva',
      phone: '(99) 99999-9999',
      address: 'Caxias-MA',
      bio: 'Buscando novas oportunidades e crescimento profissional.',
      document: '000.000.000-00',
    },
    {
      email: 'maria@caxias.com',
      password: '123456',
      type: 'candidate',
      name: 'Maria Oliveira',
      phone: '(99) 99999-9999',
      address: 'Caxias-MA',
      bio: 'Experiência em vendas e atendimento ao cliente.',
      document: '000.000.000-00',
    },
    {
      email: 'rh@lojacaxias.com',
      password: '123456',
      type: 'company',
      companyName: 'Loja Caxias',
      site: 'www.lojacaxias.com.br',
      address: 'Avenida 1º de junho, 500, Centro - Caxias, MA',
      sector: 'Varejo',
      founded: '2020',
      contactEmail: 'lojacaxias@gmail.com',
      phone: '(99) 99999-9999',
      description: 'Somos uma empresa de varejo de roupas focada em moda feminina. Nossa missão é trazer moda e estilo para as mulheres de Caxias.',
      document: '00.000.000/0001-00',
      type: 'company',
    },
  ],
};

const elements = {
  loginTab: document.getElementById('loginTab'),
  registerTab: document.getElementById('registerTab'),
  loginSection: document.getElementById('loginSection'),
  homeSection: document.getElementById('homeSection'),
  jobsSection: document.getElementById('jobsSection'),
  coursesSection: document.getElementById('coursesSection'),
  aboutSection: document.getElementById('aboutSection'),
  candidateSection: document.getElementById('candidateSection'),
  companySection: document.getElementById('companySection'),
  loginFields: document.getElementById('loginFields'),
  registerFields: document.getElementById('registerFields'),
  companyNameLabel: document.getElementById('companyNameLabel'),
  registerCompany: document.getElementById('registerCompany'),
  cpfLabel: document.getElementById('cpfLabel'),
  registerButton: document.getElementById('registerButton'),
  loginButton: document.getElementById('loginButton'),
  switchToRegister: document.getElementById('switchToRegister'),
  heroSearchButton: document.getElementById('heroSearchButton'),
  heroSearch: document.getElementById('heroSearch'),
  jobSearch: document.getElementById('jobSearch'),
  jobLocation: document.getElementById('jobLocation'),
  jobSort: document.getElementById('jobSort'),
  jobList: document.getElementById('jobList'),
  featuredJobs: document.getElementById('featuredJobs'),
  companyRegisterButton: document.getElementById('companiesRegisterButton'),
  learnMoreButton: document.getElementById('learnMoreButton'),
  aboutCreateAccount: document.getElementById('aboutCreateAccount'),
  footerLinks: document.querySelectorAll('.footer-link'),
  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  registerName: document.getElementById('registerName'),
  registerEmail: document.getElementById('registerEmail'),
  registerDocument: document.getElementById('registerDocument'),
  registerPassword: document.getElementById('registerPassword'),
  candidateName: document.getElementById('candidateName'),
  candidateEmail: document.getElementById('candidateEmail'),
  candidateApplications: document.getElementById('candidateApplications'),
  candidateDashboardWrapper: document.getElementById('candidateDashboardWrapper'),
  candidateProfileSection: document.getElementById('candidateProfileSection'),
  profileFullName: document.getElementById('profileFullName'),
  profileEmail: document.getElementById('profileEmail'),
  profilePhone: document.getElementById('profilePhone'),
  profileAddress: document.getElementById('profileAddress'),
  profileBio: document.getElementById('profileBio'),
  profileEducation: document.getElementById('profileEducation'),
  profileSkills: document.getElementById('profileSkills'),
  cancelCandidateProfile: document.getElementById('cancelCandidateProfile'),
  saveCandidateProfile: document.getElementById('saveCandidateProfile'),
  candidateEditProfile: document.getElementById('candidateEditProfile'),
  companyName: document.getElementById('companyName'),
  companySite: document.getElementById('companySite'),
  companyAddress: document.getElementById('companyAddress'),
  companySector: document.getElementById('companySector'),
  companyFounded: document.getElementById('companyFounded'),
  companyContactEmail: document.getElementById('companyContactEmail'),
  companyContactPhone: document.getElementById('companyContactPhone'),
  companyDescription: document.getElementById('companyDescription'),
  manageJobsButton: document.getElementById('manageJobsButton'),
  companyProfileButton: document.getElementById('companyProfileButton'),
  companyJobsSection: document.getElementById('companyJobsSection'),
  companyProfileSection: document.getElementById('companyProfileSection'),
  companyCandidatesSection: document.getElementById('companyCandidatesSection'),
  companyCandidatesTable: document.getElementById('companyCandidatesTable'),
  companyProfileEditSection: document.getElementById('companyProfileEditSection'),
  jobFormSection: document.getElementById('jobFormSection'),
  newJobButton: document.getElementById('newJobButton'),
  editCompanyProfile: document.getElementById('editCompanyProfile'),
  cancelJobForm: document.getElementById('cancelJobForm'),
  saveJobButton: document.getElementById('saveJobButton'),
  backToJobs: document.getElementById('backToJobs'),
  editCompanyName: document.getElementById('editCompanyName'),
  editCompanySite: document.getElementById('editCompanySite'),
  editCompanyAddress: document.getElementById('editCompanyAddress'),
  editCompanySector: document.getElementById('editCompanySector'),
  editCompanyFounded: document.getElementById('editCompanyFounded'),
  editCompanyContactEmail: document.getElementById('editCompanyContactEmail'),
  editCompanyPhone: document.getElementById('editCompanyPhone'),
  editCompanyDescription: document.getElementById('editCompanyDescription'),
  cancelCompanyProfileEdit: document.getElementById('cancelCompanyProfileEdit'),
  saveCompanyProfile: document.getElementById('saveCompanyProfile'),
  backToCompanyJobs: document.getElementById('backToCompanyJobs'),
  jobFormTitle: document.getElementById('jobFormTitle'),
  jobTitle: document.getElementById('jobTitle'),
  jobLocationField: document.getElementById('jobLocationField'),
  jobType: document.getElementById('jobType'),
  jobSalary: document.getElementById('jobSalary'),
  jobPublishDate: document.getElementById('jobPublishDate'),
  jobDeadline: document.getElementById('jobDeadline'),
  jobDescription: document.getElementById('jobDescription'),
  jobRequirements: document.getElementById('jobRequirements'),
  jobResponsibilities: document.getElementById('jobResponsibilities'),
  toastMessage: document.getElementById('toastMessage'),
};

const pageButtons = document.querySelectorAll('[data-section]');
const headerActions = document.getElementById('headerActions');
const userTypeInputs = document.querySelectorAll('input[name="userType"]');
const formTitle = document.getElementById('formTitle');
const formSubtitle = document.getElementById('formSubtitle');
const toggleActionText = document.getElementById('toggleActionText');

function closeAllPanels() {
  if (elements.candidateDashboardWrapper) {
    elements.candidateDashboardWrapper.classList.remove('hidden');
  }
  if (elements.candidateProfileSection) {
    elements.candidateProfileSection.classList.add('hidden');
  }
  if (elements.companyJobsSection) {
    elements.companyJobsSection.classList.remove('hidden');
  }
  if (elements.companyProfileSection) {
    elements.companyProfileSection.classList.add('hidden');
  }
  if (elements.companyCandidatesSection) {
    elements.companyCandidatesSection.classList.add('hidden');
  }
  if (elements.companyProfileEditSection) {
    elements.companyProfileEditSection.classList.add('hidden');
  }
  if (elements.jobFormSection) {
    elements.jobFormSection.classList.add('hidden');
  }
}

function showSection(sectionId) {
  const sections = [
    elements.loginSection,
    elements.homeSection,
    elements.jobsSection,
    elements.coursesSection,
    elements.aboutSection,
    elements.candidateSection,
    elements.companySection,
  ];
  sections.forEach((section) => {
    section.classList.toggle('hidden', section.id !== sectionId);
  });
  closeAllPanels();
}

function showToast(message) {
  elements.toastMessage.textContent = message;
  elements.toastMessage.classList.remove('hidden');
  setTimeout(() => elements.toastMessage.classList.add('hidden'), 2200);
}

function changeTab(mode) {
  if (mode === 'login') {
    elements.loginTab.classList.add('active');
    elements.registerTab.classList.remove('active');
    elements.loginFields.classList.remove('hidden');
    elements.registerFields.classList.add('hidden');
    formTitle.textContent = 'Entrar no Caxias Vagas';
    formSubtitle.textContent = 'Entrar com seu email e senha para acessar sua conta';
    toggleActionText.innerHTML = 'Ainda não tem uma conta? <a href="#" id="switchToRegister">Cadastre-se</a>';
    bindSwitchLink();
  } else {
    elements.loginTab.classList.remove('active');
    elements.registerTab.classList.add('active');
    elements.loginFields.classList.add('hidden');
    elements.registerFields.classList.remove('hidden');
    formTitle.textContent = 'Criar sua conta';
    formSubtitle.textContent = 'Preencha os dados abaixo para se cadastrar';
    toggleActionText.innerHTML = 'Já tem uma conta? <a href="#" id="switchToLogin">Faça login</a>';
    bindSwitchLink();
  }
}

function bindSwitchLink() {
  const loginLink = document.getElementById('switchToLogin');
  const registerLink = document.getElementById('switchToRegister');
  if (loginLink) {
    loginLink.addEventListener('click', (event) => {
      event.preventDefault();
      changeTab('login');
    });
  }
  if (registerLink) {
    registerLink.addEventListener('click', (event) => {
      event.preventDefault();
      changeTab('register');
    });
  }
}

function updateRegisterFields() {
  const selectedType = state.userType;
  if (selectedType === 'company') {
    elements.companyNameLabel.classList.remove('hidden');
    elements.registerCompany.classList.remove('hidden');
    elements.cpfLabel.textContent = 'CNPJ';
  } else {
    elements.companyNameLabel.classList.add('hidden');
    elements.registerCompany.classList.add('hidden');
    elements.cpfLabel.textContent = 'CPF';
  }
}

function processLogin() {
  const email = elements.loginEmail.value.trim();
  const password = elements.loginPassword.value.trim();
  const selectedType = state.userType;
  if (!email || !password) {
    showToast('Preencha email e senha.');
    return;
  }

  const user = state.users.find((item) => item.email === email && item.password === password && item.type === selectedType);
  if (!user) {
    showToast('Credenciais inválidas.');
    return;
  }

  state.currentUser = user;
  localStorage.setItem('caxiasUser', JSON.stringify(user));
  showToast('Login realizado com sucesso!');
  renderApp();
}

function processRegister() {
  const name = elements.registerName.value.trim();
  const email = elements.registerEmail.value.trim();
  const password = elements.registerPassword.value.trim();
  const documentValue = elements.registerDocument.value.trim();
  const type = state.userType;

  if (!name || !email || !password || !documentValue) {
    showToast('Preencha todos os campos.');
    return;
  }

  if (state.users.some((item) => item.email === email)) {
    showToast('Este email já está cadastrado.');
    return;
  }

  const newUser = type === 'company'
    ? {
      email,
      password,
      type,
      companyName: elements.registerCompany.value.trim() || name,
      site: 'www.' + name.toLowerCase().replace(/\s+/g, '') + '.com.br',
      address: '',
      sector: '',
      founded: '',
      contactEmail: email,
      phone: '(99) 99999-9999',
      description: '',
      document: documentValue,
    }
    : {
      email,
      password,
      type,
      name,
      phone: '(99) 99999-9999',
      address: 'Caxias-MA',
      bio: 'Novo candidato cadastrado.',
      document: documentValue,
    };

  state.users.push(newUser);
  localStorage.setItem('caxiasUser', JSON.stringify(newUser));
  state.currentUser = newUser;
  showToast('Cadastro realizado com sucesso!');
  renderApp();
}

function renderFeaturedJobs() {
  const activeJobs = state.jobs.filter((job) => job.status === 'Ativa').slice(0, 2);
  elements.featuredJobs.innerHTML = activeJobs.map((job) => `
    <div class="job-card">
      <div class="job-details">
        <div>
          <h3>${job.title}</h3>
          <p>${job.company}</p>
          <p>${job.location}</p>
        </div>
        <span class="status-badge">${job.type}</span>
      </div>
      <p>${job.description.slice(0, 100)}...</p>
      <button class="secondary-button" data-job-id="${job.id}">Ver mais</button>
    </div>
  `).join('');
}

function createJobCard(job) {
  return `
    <div class="job-card">
      <div class="job-details">
        <div>
          <h3>${job.title}</h3>
          <p>${job.company}</p>
          <p>${job.location}</p>
        </div>
        <span class="status-badge">${job.type}</span>
      </div>
      <p>${job.description.slice(0, 120)}...</p>
      <div class="button-row">
        <button class="secondary-button" data-action="details" data-job-id="${job.id}">Ver detalhes</button>
        <button class="primary-button" data-action="apply" data-job-id="${job.id}">Candidatar-se</button>
      </div>
    </div>
  `;
}

function renderJobList() {
  const search = elements.jobSearch.value.toLowerCase().trim();
  const location = elements.jobLocation.value.toLowerCase().trim();
  const sort = elements.jobSort.value;
  const filters = Array.from(document.querySelectorAll('.job-filter'))
    .filter((checkbox) => checkbox.checked)
    .map((checkbox) => checkbox.value);

  const filteredJobs = state.jobs
    .filter((job) => filters.includes(job.type))
    .filter((job) => !search || [job.title, job.company, job.description].some((value) => value.toLowerCase().includes(search)))
    .filter((job) => !location || job.location.toLowerCase().includes(location));

  if (sort === 'salary') {
    filteredJobs.sort((a, b) => (a.salary.localeCompare(b.salary)));
  } else {
    filteredJobs.sort((a, b) => new Date(b.publishDate) - new Date(a.publishDate));
  }

  elements.jobList.innerHTML = filteredJobs.map(createJobCard).join('') || '<p>Nenhuma vaga encontrada.</p>';
}

function renderCandidateDashboard() {
  if (!state.currentUser) return;
  elements.candidateName.textContent = state.currentUser.name;
  elements.candidateEmail.textContent = state.currentUser.email;
  const applications = state.applications.filter((app) => app.userEmail === state.currentUser.email);

  elements.candidateApplications.innerHTML = applications.length
    ? applications.map((app) => {
      const job = state.jobs.find((item) => item.id === app.jobId);
      return `
        <div class="job-card">
          <div class="job-details">
            <div>
              <h3>${job?.title || 'Vaga removida'}</h3>
              <p>${job?.company || ''}</p>
            </div>
            <span class="status-badge">${app.status}</span>
          </div>
          <p>Aplicou em ${app.date}</p>
        </div>
      `;
    }).join('')
    : '<p>Você ainda não se candidatou a nenhuma vaga.</p>';
}

function renderCompanyDashboard() {
  if (!state.currentUser) return;
  elements.companyName.textContent = state.currentUser.companyName;
  elements.companySite.textContent = state.currentUser.site;
  elements.companyAddress.textContent = state.currentUser.address;
  elements.companySector.textContent = state.currentUser.sector;
  elements.companyFounded.textContent = state.currentUser.founded;
  elements.companyContactEmail.textContent = state.currentUser.contactEmail;
  elements.companyContactPhone.textContent = state.currentUser.phone;
  elements.companyDescription.textContent = state.currentUser.description;
  const companyJobs = state.jobs.filter((job) => job.companyId === state.currentUser.email || job.companyId === 'comp-1');

  elements.companyJobsTable.innerHTML = companyJobs.length
    ? `
      <table class="company-table">
        <thead>
          <tr>
            <th>Título</th>
            <th>Localização</th>
            <th>Tipo</th>
            <th>Candidatos</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          ${companyJobs.map((job) => {
            const candidateCount = state.applications.filter((app) => app.jobId === job.id).length;
            return `
              <tr>
                <td>${job.title}</td>
                <td>${job.location}</td>
                <td>${job.type}</td>
                <td>${candidateCount}</td>
                <td>${job.status}</td>
                <td>
                  <button class="secondary-button" data-action="edit-job" data-job-id="${job.id}">Editar</button>
                  <button class="secondary-button" data-action="view-candidates" data-job-id="${job.id}">Candidatos</button>
                  <button class="secondary-button" data-action="toggle-status" data-job-id="${job.id}">${job.status === 'Ativa' ? 'Desativar' : 'Ativar'}</button>
                </td>
              </tr>
            `;
          }).join('')}
        </tbody>
      </table>
    `
    : '<p>Não há vagas cadastradas ainda.</p>';
}

function handleJobButtons(event) {
  const action = event.target.dataset.action;
  const jobId = event.target.dataset.jobId;
  if (!action || !jobId) return;

  if (action === 'details') {
    openJobDetail(jobId);
  }
  if (action === 'apply') {
    applyToJob(jobId);
  }
  if (action === 'edit-job') {
    openJobForm(jobId);
  }
  if (action === 'view-candidates') {
    viewCandidates(jobId);
  }
  if (action === 'toggle-status') {
    toggleJobStatus(jobId);
  }
}

function openJobDetail(jobId) {
  const job = state.jobs.find((item) => item.id === jobId);
  if (!job) return;
  const detailCard = document.getElementById('jobDetailCard');
  detailCard.innerHTML = `
    <button class="back-link" id="closeJobDetail">← Voltar</button>
    <div class="job-details">
      <div>
        <h3>${job.title}</h3>
        <p>${job.company}</p>
        <p>${job.location}</p>
      </div>
      <span class="status-badge">${job.type}</span>
    </div>
    <p>${job.description}</p>
    <div class="detail-row">
      <div>
        <strong>Salário</strong>
        <p>${job.salary}</p>
      </div>
      <div>
        <strong>Publicada em</strong>
        <p>${new Date(job.publishDate).toLocaleDateString('pt-BR')}</p>
      </div>
      <div>
        <strong>Data limite</strong>
        <p>${job.deadline ? new Date(job.deadline).toLocaleDateString('pt-BR') : '-'}</p>
      </div>
    </div>
    <div class="job-section">
      <strong>Requisitos</strong>
      <ul>${job.requirements.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>
    <div class="job-section">
      <strong>Responsabilidades</strong>
      <ul>${job.responsibilities.map((item) => `<li>${item}</li>`).join('')}</ul>
    </div>
    <div class="button-row">
      ${state.currentUser && state.currentUser.type === 'candidate' ? `<button class="primary-button" data-action="apply" data-job-id="${job.id}">Candidatar-se</button>` : ''}
    </div>
  `;
  detailCard.classList.remove('hidden');
  detailCard.scrollIntoView({ behavior: 'smooth' });
  document.getElementById('closeJobDetail').addEventListener('click', () => {
    detailCard.classList.add('hidden');
  });
}

function applyToJob(jobId) {
  if (!state.currentUser || state.currentUser.type !== 'candidate') {
    showToast('Faça login como candidato para se candidatar.');
    return;
  }
  const existing = state.applications.find((app) => app.jobId === jobId && app.userEmail === state.currentUser.email);
  if (existing) {
    showToast('Você já se candidatou a esta vaga.');
    return;
  }
  state.applications.push({
    id: `app-${Date.now()}`,
    jobId,
    userEmail: state.currentUser.email,
    name: state.currentUser.name,
    date: new Date().toLocaleDateString('pt-BR'),
    status: 'Pendente',
  });
  showToast('Aplicação enviada com sucesso.');
  renderCandidateDashboard();
}

function viewCandidates(jobId) {
  showCompanyCandidates(jobId);
}

function showCompanyCandidates(jobId) {
  const job = state.jobs.find((item) => item.id === jobId);
  if (!job) return;
  const candidates = state.applications.filter((app) => app.jobId === jobId);
  elements.companyJobsSection.classList.add('hidden');
  elements.companyProfileSection.classList.add('hidden');
  elements.jobFormSection.classList.add('hidden');
  elements.companyCandidatesSection.classList.remove('hidden');
  elements.companyCandidatesTable.innerHTML = candidates.length
    ? `
      <h4>Vaga: ${job.title}</h4>
      <table class="company-table">
        <thead>
          <tr>
            <th>Nome</th>
            <th>E-mail</th>
            <th>Data</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${candidates.map((app) => `
            <tr>
              <td>${app.name}</td>
              <td>${app.userEmail}</td>
              <td>${app.date}</td>
              <td>${app.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    `
    : '<p>Não há candidatos para esta vaga ainda.</p>';
}

function openCompanyProfileEdit() {
  if (!state.currentUser) return;
  elements.companyJobsSection.classList.add('hidden');
  elements.companyProfileSection.classList.add('hidden');
  elements.companyCandidatesSection.classList.add('hidden');
  elements.jobFormSection.classList.add('hidden');
  elements.companyProfileEditSection.classList.remove('hidden');
  elements.editCompanyName.value = state.currentUser.companyName || '';
  elements.editCompanySite.value = state.currentUser.site || '';
  elements.editCompanyAddress.value = state.currentUser.address || '';
  elements.editCompanySector.value = state.currentUser.sector || '';
  elements.editCompanyFounded.value = state.currentUser.founded || '';
  elements.editCompanyContactEmail.value = state.currentUser.contactEmail || '';
  elements.editCompanyPhone.value = state.currentUser.phone || '';
  elements.editCompanyDescription.value = state.currentUser.description || '';
}

function cancelCompanyEdit() {
  elements.companyProfileEditSection.classList.add('hidden');
  elements.companyProfileSection.classList.remove('hidden');
}

function saveCompanyProfile() {
  if (!state.currentUser) return;
  const user = state.users.find((item) => item.email === state.currentUser.email);
  if (!user) return;
  user.companyName = elements.editCompanyName.value.trim();
  user.site = elements.editCompanySite.value.trim();
  user.address = elements.editCompanyAddress.value.trim();
  user.sector = elements.editCompanySector.value.trim();
  user.founded = elements.editCompanyFounded.value.trim();
  user.contactEmail = elements.editCompanyContactEmail.value.trim();
  user.phone = elements.editCompanyPhone.value.trim();
  user.description = elements.editCompanyDescription.value.trim();
  state.currentUser = user;
  localStorage.setItem('caxiasUser', JSON.stringify(user));
  renderCompanyDashboard();
  cancelCompanyEdit();
  showToast('Perfil da empresa atualizado.');
}

function openCandidateProfile() {
  if (!state.currentUser) return;
  elements.candidateDashboardWrapper.classList.add('hidden');
  elements.candidateProfileSection.classList.remove('hidden');
  elements.profileFullName.value = state.currentUser.name || '';
  elements.profileEmail.value = state.currentUser.email;
  elements.profilePhone.value = state.currentUser.phone || '';
  elements.profileAddress.value = state.currentUser.address || '';
  elements.profileBio.value = state.currentUser.bio || '';
  elements.profileEducation.value = state.currentUser.education || '';
  elements.profileSkills.value = state.currentUser.skills || '';
}

function closeCandidateProfile() {
  elements.candidateProfileSection.classList.add('hidden');
  elements.candidateDashboardWrapper.classList.remove('hidden');
}

function saveCandidateProfile() {
  if (!state.currentUser) return;
  const user = state.users.find((item) => item.email === state.currentUser.email);
  if (!user) return;
  user.name = elements.profileFullName.value.trim();
  user.phone = elements.profilePhone.value.trim();
  user.address = elements.profileAddress.value.trim();
  user.bio = elements.profileBio.value.trim();
  user.education = elements.profileEducation.value.trim();
  user.skills = elements.profileSkills.value.trim();
  state.currentUser = user;
  localStorage.setItem('caxiasUser', JSON.stringify(user));
  renderCandidateDashboard();
  closeCandidateProfile();
  showToast('Perfil atualizado com sucesso.');
}

function toggleJobStatus(jobId) {
  const job = state.jobs.find((item) => item.id === jobId);
  if (!job) return;
  job.status = job.status === 'Ativa' ? 'Inativa' : 'Ativa';
  showToast(`Vaga ${job.status.toLowerCase()}.`);
  renderCompanyDashboard();
  renderJobList();
}

function openJobForm(jobId = null) {
  elements.jobFormSection.classList.remove('hidden');
  elements.companyJobsSection.classList.add('hidden');
  elements.companyProfileSection.classList.add('hidden');
  elements.jobFormTitle.textContent = jobId ? 'Editar Vaga' : 'Criar Nova Vaga';
  state.editingJobId = jobId;
  const job = state.jobs.find((item) => item.id === jobId);
  if (job) {
    elements.jobTitle.value = job.title;
    elements.jobLocationField.value = job.location;
    elements.jobType.value = job.type;
    elements.jobSalary.value = job.salary;
    elements.jobPublishDate.value = job.publishDate;
    elements.jobDeadline.value = job.deadline;
    elements.jobDescription.value = job.description;
    elements.jobRequirements.value = job.requirements.join('\n');
    elements.jobResponsibilities.value = job.responsibilities.join('\n');
    document.querySelectorAll('input[name="jobStatus"]').forEach((input) => {
      input.checked = input.value === job.status;
    });
  } else {
    elements.jobTitle.value = '';
    elements.jobLocationField.value = '';
    elements.jobType.value = 'CLT';
    elements.jobSalary.value = '';
    elements.jobPublishDate.value = '';
    elements.jobDeadline.value = '';
    elements.jobDescription.value = '';
    elements.jobRequirements.value = '';
    elements.jobResponsibilities.value = '';
    document.querySelectorAll('input[name="jobStatus"]').forEach((input) => {
      input.checked = input.value === 'Ativa';
    });
  }
}

function closeJobForm() {
  elements.jobFormSection.classList.add('hidden');
  elements.companyJobsSection.classList.remove('hidden');
}

function saveJob() {
  const title = elements.jobTitle.value.trim();
  const location = elements.jobLocationField.value.trim();
  const type = elements.jobType.value.trim();
  const salary = elements.jobSalary.value.trim();
  const publishDate = elements.jobPublishDate.value;
  const deadline = elements.jobDeadline.value;
  const description = elements.jobDescription.value.trim();
  const requirements = elements.jobRequirements.value.split('\n').map((line) => line.trim()).filter(Boolean);
  const responsibilities = elements.jobResponsibilities.value.split('\n').map((line) => line.trim()).filter(Boolean);
  const status = document.querySelector('input[name="jobStatus"]:checked').value;

  if (!title || !location || !type || !description) {
    showToast('Preencha título, localização, tipo e descrição.');
    return;
  }

  if (state.editingJobId) {
    const job = state.jobs.find((item) => item.id === state.editingJobId);
    if (job) {
      Object.assign(job, { title, location, type, salary, publishDate, deadline, description, requirements, responsibilities, status });
      showToast('Vaga atualizada com sucesso.');
    }
  } else {
    state.jobs.push({
      id: `job-${Date.now()}`,
      title,
      company: state.currentUser.companyName,
      location,
      type,
      salary,
      publishDate: publishDate || new Date().toISOString().slice(0, 10),
      deadline,
      description,
      requirements,
      responsibilities,
      status,
      companyId: state.currentUser.email,
    });
    showToast('Vaga criada com sucesso.');
  }
  closeJobForm();
  renderCompanyDashboard();
  renderJobList();
}

function bindUI() {
  elements.loginTab.addEventListener('click', () => changeTab('login'));
  elements.registerTab.addEventListener('click', () => changeTab('register'));
  elements.loginButton.addEventListener('click', processLogin);
  elements.registerButton.addEventListener('click', processRegister);
  elements.heroSearchButton.addEventListener('click', () => showSection('jobsSection'));
  elements.jobSearch.addEventListener('input', renderJobList);
  elements.jobLocation.addEventListener('input', renderJobList);
  elements.jobSort.addEventListener('change', renderJobList);
  document.querySelectorAll('.job-filter').forEach((checkbox) => checkbox.addEventListener('change', renderJobList));
  elements.companyRegisterButton.addEventListener('click', () => {
    showSection('loginSection');
    changeTab('register');
    state.userType = 'company';
    document.querySelector('input[name="userType"][value="company"]').checked = true;
    updateRegisterFields();
  });
  elements.learnMoreButton.addEventListener('click', () => showSection('aboutSection'));
  elements.aboutCreateAccount.addEventListener('click', () => {
    showSection('loginSection');
    changeTab('register');
  });
  [...pageButtons].forEach((button) => button.addEventListener('click', () => showSection(button.dataset.section + 'Section')));
  elements.manageJobsButton.addEventListener('click', () => {
    elements.manageJobsButton.classList.add('active');
    elements.companyProfileButton.classList.remove('active');
    elements.companyJobsSection.classList.remove('hidden');
    elements.companyProfileSection.classList.add('hidden');
    elements.jobFormSection.classList.add('hidden');
  });
  elements.companyProfileButton.addEventListener('click', () => {
    elements.manageJobsButton.classList.remove('active');
    elements.companyProfileButton.classList.add('active');
    elements.companyProfileSection.classList.remove('hidden');
    elements.companyJobsSection.classList.add('hidden');
    elements.jobFormSection.classList.add('hidden');
    elements.companyCandidatesSection.classList.add('hidden');
    elements.companyProfileEditSection.classList.add('hidden');
  });
  elements.newJobButton.addEventListener('click', () => openJobForm());
  elements.cancelJobForm.addEventListener('click', closeJobForm);
  elements.backToJobs.addEventListener('click', closeJobForm);
  elements.saveJobButton.addEventListener('click', saveJob);
  elements.candidateProfileButton.addEventListener('click', openCandidateProfile);
  elements.candidateEditProfile.addEventListener('click', openCandidateProfile);
  elements.cancelCandidateProfile.addEventListener('click', closeCandidateProfile);
  elements.saveCandidateProfile.addEventListener('click', saveCandidateProfile);
  elements.editCompanyProfile.addEventListener('click', openCompanyProfileEdit);
  elements.cancelCompanyProfileEdit.addEventListener('click', cancelCompanyEdit);
  elements.backToCompanyJobs.addEventListener('click', () => {
    elements.companyCandidatesSection.classList.add('hidden');
    elements.companyJobsSection.classList.remove('hidden');
    elements.companyProfileSection.classList.add('hidden');
    elements.companyProfileEditSection.classList.add('hidden');
  });
  elements.saveCompanyProfile.addEventListener('click', saveCompanyProfile);
  userTypeInputs.forEach((input) => {
    input.addEventListener('change', (event) => {
      state.userType = event.target.value;
      updateRegisterFields();
    });
  });
  elements.loginSection.addEventListener('submit', (event) => event.preventDefault());
  elements.homeSection.addEventListener('click', (event) => {
    const jobId = event.target.dataset.jobId;
    if (jobId) {
      openJobDetail(jobId);
    }
  });
  elements.jobsSection.addEventListener('click', handleJobButtons);
}

function loadUserFromStorage() {
  const stored = localStorage.getItem('caxiasUser');
  if (!stored) return;
  try {
    state.currentUser = JSON.parse(stored);
  } catch (error) {
    state.currentUser = null;
  }
}

function renderApp() {
  if (!state.currentUser) {
    showSection('loginSection');
    elements.headerActions.classList.add('hidden');
    return;
  }

  elements.headerActions.classList.remove('hidden');
  if (state.currentUser.type === 'candidate') {
    showSection('candidateSection');
    renderCandidateDashboard();
  } else {
    showSection('companySection');
    renderCompanyDashboard();
  }
  renderJobList();
  renderFeaturedJobs();
}

function init() {
  bindUI();
  bindSwitchLink();
  updateRegisterFields();
  renderFeaturedJobs();
  renderJobList();
  loadUserFromStorage();
  renderApp();
}

init();
