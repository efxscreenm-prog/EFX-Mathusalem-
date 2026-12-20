/* EFX STUDYPLACE — application (version 4.6.0). Un seul fichier JavaScript pour toutes les pages. */
try{var t=localStorage.getItem('efx_theme');if(t)document.documentElement.setAttribute('data-theme',t)}catch(e){}
const EFX_PAGE=document.body.dataset.page||'accueil';
const efxFile=r=>r==='accueil'?'index.html':r+'.html';
const EFX_TITLES={"accueil": "Accueil", "cours": "Cours", "services": "Produits et services", "abonnement": "Abonnement", "candidature": "Candidature", "modalites": "Modalités d’accès", "apropos": "À propos", "contact": "Contact", "verification": "Vérification de document", "confidentialite": "Conditions et confidentialité", "connexion": "Connexion", "inscription": "Inscription", "application": "Application", "recherche": "Recherche", "culture": "Culture", "projets": "Projets", "projet-nouveau": "Nouveau projet", "projet": "Projet", "admin-login": "Espace administrateur", "nouveau-mot-de-passe": "Nouveau mot de passe", "compte": "Mon compte", "admin": "Tableau de bord", "repetition": "Cours de répétition", "annonce": "Annonce", "messages": "Messagerie", "portfolio": "Portfolio", "bio": "Biographie", "primes": "Primes", "formations": "Formations", "formation": "Formation", "enseignant": "Espace enseignant", "reseau": "Réseau", "discussion": "Discussion", "etablissements": "Établissements", "etablissement": "Établissement", "parametres": "Paramètres", "gestion": "Agenda", "live": "LIVE", "creer-etablissement": "Créer un établissement", "gestion-etablissement": "Gestion de l’établissement", "groupes": "Groupes", "postuler-enseignement": "Postuler à l’enseignement", "inbox-enseignants": "Candidatures enseignants", "epreuves": "Évaluation", "epreuve": "Épreuve", "notes": "Notes", "evaluations": "Évaluation des membres", "espace-rep": "Espace de répétition", "cahier": "Cahier des charges", "espace": "Espace", "produit": "Produit", "service": "Service", "panier": "Panier", "anniversaires": "Anniversaires"};
function efxLoader(r){const l=document.getElementById('page-loader');if(!l)return;const t=l.querySelector('.pl-t');if(t)t.textContent='Changement vers « '+(EFX_TITLES[r]||r)+' »';l.classList.remove('on');void l.offsetWidth;l.classList.add('on')}
// ===== Paramètres Supabase (URL du projet et clé publique « publishable ») =====
const CFG={url:'https://xkipcpnjshjifdbjohkw.supabase.co',key:'sb_publishable_9pEoKYu4UQiNXYX0UAfBkg_D3TZZT5k',mail:'efxscreenm@gmail.com',mtn:'678166542',om:'689054370',chatFunction:'efx-chat'};
// =====================================================================
let db=null;
try{if(!CFG.url.includes('VOTRE')&&window.supabase)db=supabase.createClient(CFG.url,CFG.key)}catch(e){console.error(e)}
const ok=!!db;
let LANG='fr';try{const p=new URLSearchParams(location.search).get('lang');if(p==='en'||p==='fr')localStorage.setItem('efx_lang',p);LANG=localStorage.getItem('efx_lang')||((navigator.language||'fr').toLowerCase().startsWith('en')?'en':'fr')}catch(e){}
const LOC=LANG==='en'?'en-GB':'fr-FR';
function setLang(l){try{localStorage.setItem('efx_lang',l)}catch(e){}location.reload()}
const EN={"Accueil":"Home","Cours":"Courses","Gestion":"Time management","Live":"Live","Paramètres":"Settings","Formations":"Training","Culture":"Culture","Produits et services":"Products and services","Projets":"Projects","Abonnement":"Subscription","Candidature":"Application","Rechercher":"Search","À propos":"About","Contact":"Contact","Se connecter":"Log in","Créer un compte":"Create an account","Annonces":"Announcements","Voir plus":"See more","Construire son avenir":"Building your future","EFX STUDYPLACE est une plateforme numérique de révision, d’études et d’approfondissement. Elle vise la remise à niveau de tous les étudiants : documents, images, audios et vidéos pour comprendre et assimiler les cours manqués ou mal compris.":"EFX STUDYPLACE is a digital platform for revision, study and in-depth learning. It aims to help all students catch up: documents, images, audio and videos to understand and absorb missed or poorly understood lessons.","EFX STUDYPLACE est une plateforme de révision et de remise à niveau : cours PDF, audios, vidéos et images.":"EFX STUDYPLACE is a platform for revision and catching up: PDF courses, audio, videos and images.","JavaScript est désactivé : activez-le ou ouvrez ce fichier dans un navigateur (Chrome, Firefox, Safari) pour utiliser le site.":"JavaScript is disabled: enable it or open this file in a browser (Chrome, Firefox, Safari) to use the site.","Parcourir les cours":"Browse courses","Voir les abonnements":"View subscriptions","Vous avez déjà un compte ?":"Already have an account?","Retrouvez vos cours et votre abonnement.":"Find your courses and your subscription.","Nouveau sur la plateforme ?":"New to the platform?","Créez un compte en une minute. En vous inscrivant, vous acceptez nos":"Create an account in a minute. By signing up, you accept our","conditions d’utilisation et notre politique de confidentialité":"terms of use and privacy policy","S’inscrire":"Sign up","Concours et répétitions":"Entrance exam and tutoring","Postulez à l’ESTLC ou inscrivez-vous aux cours de répétition.":"Apply to ESTLC or sign up for tutoring classes.","Déposer ma candidature":"Submit my application","Nous trouver":"Find us","Adresse :":"Address:","Ambam, Ebolowa, Sud-Cameroun · B.P. 01 Ambam":"Ambam, Ebolowa, South Cameroon · P.O. Box 01 Ambam","EFX STUDYPLACE · Ambam, Sud-Cameroun · B.P. 01 Ambam":"EFX STUDYPLACE · Ambam, South Cameroon · P.O. Box 01 Ambam","E-mail :":"Email:","Téléphone :":"Phone:","Nous écrire":"Write to us","Modalités d’accès":"How to access","Conditions et confidentialité":"Terms and privacy","Espace administrateur":"Administrator area","EFX, votre assistant":"EFX, your assistant","Envoyer":"Send","Messagerie":"Messages","Mode sombre ou clair":"Dark or light mode","Image précédente":"Previous image","Image suivante":"Next image","Vidéo":"Video","Rechercher un cours, une année, un document…":"Search for a course, a year, a document…","Discuter avec EFX":"Chat with EFX","Assistant EFX":"EFX assistant","Fermer":"Close","Posez votre question…":"Ask your question…","Cours PDF":"PDF courses","Documents":"Documents","Audios":"Audio","Vidéos":"Videos","Images":"Images","Choisissez l’année académique, le niveau et la filière : les cours affichés correspondent à l’année choisie. Les contenus premium (fichiers ajoutés depuis le tableau de bord) demandent un":"Choose the academic year, level and track: the courses shown match the chosen year. Premium content (files added from the dashboard) requires an","abonnement actif":"active subscription","Année académique":"Academic year","Niveau":"Level","Filière":"Track","UE":"Unit","Intitulé":"Title","Bientôt disponible":"Coming soon","Documents ajoutés par l’administrateur":"Documents added by the administrator","Aucun contenu de ce type pour le moment.":"No content of this type yet.","Livres, romans, vidéos éducatives, épreuves et autres ressources à consulter et à télécharger.":"Books, novels, educational videos, past exams and other resources to read and download.","Tout":"All","Livres":"Books","Romans":"Novels","Vidéos éducatives":"Educational videos","Épreuves":"Past exams","Autres":"Other","Aucun document pour le moment.":"No documents yet.","Rechercher dans la culture…":"Search in culture…","Inscrivez-vous à une formation, suivez ses étapes et recevez un certificat à la fin.":"Sign up for a training course, follow its steps and receive a certificate at the end.","Formation":"Training","Connectez-vous pour continuer.":"Log in to continue.","EFX STUDYPLACE vous offre de nombreux services dans les domaines de l’éducation, du numérique, du social, du religieux et de la technologie. Choisissez une catégorie.":"EFX STUDYPLACE offers many services in education, digital, social, religious and technology fields. Choose a category.","Bureautique":"Office services","Infographie":"Graphic design","Programmation":"Programming","Éducation":"Education","Pâtisserie et restauration":"Pastry and catering","Télécom et réseaux":"Telecom and networks","Autres services":"Other services","Nos services sont disponibles en ligne et en présentiel, 24 h sur 24 et 7 jours sur 7.":"Our services are available online and in person, 24 hours a day, 7 days a week.","Ouvrir":"Open","Télécharger":"Download","Commander":"Order","Commander ce service":"Order this service","Impressions et photocopies de documents":"Document printing and photocopying","Rédaction et mise en forme : mémoires, exposés, rapports de stage, rapports de travaux pratiques, demandes d’emploi ou de stage, CV…":"Writing and formatting: dissertations, presentations, internship reports, lab reports, job or internship applications, CVs…","Reliure et conception de cahiers et documents personnalisés":"Binding and design of custom notebooks and documents","Inscriptions et préinscriptions en ligne (concours, universités…)":"Online registration and pre-registration (entrance exams, universities…)","Conception d’affiches":"Poster design","Billets d’invitation":"Invitation cards","Cartes de visite":"Business cards","Spots et affiches publicitaires":"Advertising spots and posters","Programmation et design web (JavaScript, HTML, CSS et frameworks)":"Programming and web design (JavaScript, HTML, CSS and frameworks)","Programmation C et Python":"C and Python programming","Prépas concours 2026-2027":"2026-2027 exam preparation","Cours de répétition (secondaire, 1re et 2e année du supérieur)":"Tutoring classes (secondary school, 1st and 2nd year of higher education)","Pancakes, gâteaux d’anniversaire, beignets, biscuits…":"Pancakes, birthday cakes, doughnuts, biscuits…","Plats spéciaux et plats traditionnels":"Special and traditional dishes","Buffets de cérémonie":"Ceremony buffets","Services d’identification (Orange et MTN)":"Identification services (Orange and MTN)","Orange Money et MTN Mobile Money":"Orange Money and MTN Mobile Money","Achats et paiements en ligne":"Online purchases and payments","Paiements internationaux (Cameroun - étranger)":"International payments (Cameroon - abroad)","Soumettre un projet":"Submit a project","Formules étudiants":"Student plans","Mensuel":"Monthly","Choisir cette formule":"Choose this plan","Trimestriel":"Quarterly","Semestriel":"Half-yearly","Annuel":"Yearly","Formules élèves":"Pupil plans","Connectez-vous ou créez un compte pour vous abonner.":"Log in or create an account to subscribe.","Rechercher dans le site":"Search the site","Voir":"View","Cours, années, documents, projets…":"Courses, years, documents, projects…","À propos d’EFX STUDYPLACE":"About EFX STUDYPLACE","EFX STUDYPLACE est une plateforme numérique de révision, d’études et d’approfondissement. Elle accompagne les étudiants et les élèves de l’enseignement secondaire et des premières années du supérieur, avec des cours PDF, des audios, des vidéos et des images.":"EFX STUDYPLACE is a digital platform for revision, study and in-depth learning. It supports students and pupils in secondary education and the first years of higher education, with PDF courses, audio, videos and images.","La plateforme fait partie de l’univers EFX SCREEN, dirigé par M. François-Xavier Edoa, président directeur général. Sa devise : « L’excellence à la portée ».":"The platform is part of the EFX SCREEN group, led by Mr François-Xavier Edoa, chairman and CEO. Its motto: “Excellence within reach.”","Ce que vous trouvez sur la plateforme":"What you will find on the platform","classés par année académique, niveau, filière et semestre, avec les fichiers à ouvrir ou à télécharger.":"organised by academic year, level, track and semester, with files to open or download.",": livres, romans, vidéos éducatives et épreuves.":": books, novels, educational videos and past exams.","avec étapes, contenu réservé aux membres et certificat à la fin.":"with steps, members-only content and a certificate at the end.",": soumettez le vôtre, suivez son avancement ou rejoignez celui d’un autre membre.":": submit yours, follow its progress or join another member’s.","par catégorie, avec commande en ligne.":"by category, with online ordering.","Cours de répétition":"Tutoring classes",", attestations et primes de réduction.":", attestations and discount bonuses.",", factures et fiches d’inscription téléchargeables, mode sombre et application installable sur votre téléphone.":", downloadable invoices and registration forms, dark mode and an app you can install on your phone.","Notre mission":"Our mission","Rendre les cours accessibles à tout moment, pour rattraper ce qui a été manqué ou mal compris en cours magistral.":"Make courses available at any time, to catch up on what was missed or poorly understood in lectures.","Nos domaines":"Our fields","Éducation, numérique, social, religieux et technologie.":"Education, digital, social, religious and technology.","Voir tous nos services":"See all our services","Établissement partenaire":"Partner institution","École supérieure de transport, de logistique et de commerce (ESTLC), Université d’Ebolowa, à Ambam.":"Higher School of Transport, Logistics and Commerce (ESTLC), University of Ebolowa, in Ambam.","Voir le site de l’ESTLC":"Visit the ESTLC website","Nous contacter":"Contact us","Écrire un message":"Write a message","Bio du PDG":"CEO biography","La biographie du PDG est accessible sur demande, avec l’accord de l’administrateur.":"The CEO’s biography is available on request, with the administrator’s approval.","Votre message est envoyé à efxscreenm@gmail.com.":"Your message is sent to efxscreenm@gmail.com.","Envoyer le message":"Send message","Vous pouvez aussi écrire directement à":"You can also write directly to","Autres contacts":"Other contacts","Bureau":"Office","Votre nom":"Your name","Votre e-mail":"Your email","Sujet":"Subject","Votre message":"Your message","Connexion":"Log in","Mot de passe oublié ?":"Forgot your password?","Pas encore de compte ?":"No account yet?","Je m’inscris comme":"I am signing up as","Étudiant (université)":"Student (university)","Élève (lycée ou primaire)":"Pupil (secondary or primary school)","Photo de profil":"Profile photo","Niveau d’études":"Study level","Choisir":"Choose","Choisir d’abord le niveau":"Choose the level first","J’accepte les":"I accept the","conditions d’utilisation et la politique de confidentialité":"terms of use and privacy policy","Créer mon compte":"Create my account","Déjà un compte ?":"Already have an account?","E-mail (étudiants) ou téléphone (élèves)":"Email (students) or phone (pupils)","Mot de passe":"Password","Nom complet":"Full name","Téléphone":"Phone","E-mail":"Email","Mot de passe (8 caractères minimum)":"Password (8 characters minimum)","Modalités d’accès aux produits et services EFX":"How to access EFX products and services","Accéder aux cours premium":"Access premium courses","Créez votre compte puis connectez-vous.":"Create your account, then log in.","Choisissez une formule d’abonnement.":"Choose a subscription plan.","Envoyez le montant par MTN Mobile Money (678166542) ou Orange Money (689054370).":"Send the amount by MTN Mobile Money (678166542) or Orange Money (689054370).","Saisissez la référence reçue par SMS sur la page Abonnement.":"Enter the reference received by SMS on the Subscription page.","L’administrateur vérifie le paiement et active votre accès jusqu’à la date de fin de la formule.":"The administrator checks the payment and activates your access until the plan’s end date.","Formule":"Plan","Durée":"Duration","Prix":"Price","Concours de l’ESTLC":"ESTLC entrance exam","Remplissez le":"Fill in the","formulaire de candidature":"application form",", versez les droits d’inscription (20 000 FCFA en 1re année, 25 000 FCFA en 3e année) puis déposez votre dossier physique au centre de dépôt choisi. La liste des pièces à fournir figure à la fin du formulaire.":", pay the registration fees (20,000 FCFA in 1st year, 25,000 FCFA in 3rd year), then submit your paper file at the chosen drop-off centre. The list of required documents is at the end of the form.","formulaire de demande":"request form","avec votre CNI et votre portrait. Nous vous contactons pour fixer le lieu, l’horaire et le tarif.":"with your ID card and portrait. We will contact you to set the place, time and rate.","Conditions d’utilisation et confidentialité":"Terms of use and privacy","Le service est réservé aux personnes majeures. Les contenus sont destinés à un usage personnel d’étude et ne peuvent pas être revendus ni redistribués.":"The service is reserved for adults. Content is intended for personal study use and may not be resold or redistributed.","Nous collectons les informations que vous saisissez (compte, paiements, candidatures) uniquement pour fournir le service. Elles sont accessibles à l’administrateur et ne sont jamais vendues. Pour demander la suppression de vos données, écrivez à efxscreenm@gmail.com.":"We collect the information you enter (account, payments, applications) only to provide the service. It is accessible to the administrator and is never sold. To request deletion of your data, write to efxscreenm@gmail.com.","L’assistant EFX enregistre les questions posées afin de s’améliorer. Pour répondre à des questions de culture générale, il peut interroger Wikipédia avec les mots de la question : ne saisissez pas d’informations personnelles dans le chat.":"The EFX assistant records the questions asked in order to improve. To answer general knowledge questions, it may query Wikipedia with the words of the question: do not enter personal information in the chat.","Les abonnements ne sont pas remboursables une fois l’accès activé. Un abonnement actif donne accès à tous les contenus premium jusqu’à sa date de fin.":"Subscriptions are non-refundable once access is activated. An active subscription gives access to all premium content until its end date.","Mes primes":"My bonuses","Application":"App","L’installation de l’application est réservée aux abonnés connectés.":"Installing the app is reserved for logged-in subscribers.","Retour à l’accueil":"Back to home","Contenu":"Content","Espace enseignant":"Teacher area","Bonjour, je suis":"Hello, I am",", votre assistant. Comment puis-je vous aider ?":", your assistant. How can I help you?","Prix des abonnements":"Subscription prices","Comment payer ?":"How do I pay?","Trouver un cours":"Find a course","Capitale du Cameroun ?":"Capital of Cameroon?","Qu’est-ce que la logistique ?":"What is logistics?","Combien font 15 x 12 ?":"What is 15 x 12?","Je n’ai pas encore la réponse à cette question. Je l’ai transmise à l’équipe, qui m’apprendra la réponse. Vous pouvez aussi écrire à":"I don’t have the answer to this question yet. I have passed it on to the team, who will teach me the answer. You can also write to","Nom":"Name","E-mail (facultatif)":"Email (optional)","Quantité":"Quantity","Précisions sur votre commande":"Details about your order","Envoyer la commande":"Send order","Annuler":"Cancel","Mon compte":"My account","Retour aux formations":"Back to training","Mes étapes":"My steps","Certificat disponible":"Certificate available","Télécharger le certificat":"Download the certificate","Soumettez votre projet pour être suivi, ou rejoignez celui d’un autre membre (avec l’accord du porteur du projet ou de l’administrateur).":"Submit your project to be followed, or join another member’s (with the approval of the project owner or the administrator).","Aucun projet pour le moment.":"No projects yet.","Rechercher un projet…":"Search for a project…","Titre du projet":"Project title","Domaine":"Field","Date de début":"Start date","Date de fin prévue":"Planned end date","Résumé (visible par tous les membres)":"Summary (visible to all members)","Description détaillée (visible par l’équipe)":"Detailed description (visible to the team)","Objectifs":"Objectives","Feuille de route (PDF, Word, image…)":"Roadmap (PDF, Word, image…)","Tâches de la feuille de route":"Roadmap tasks","Numéro et libellé de chaque tâche. Vous pourrez les modifier ou les supprimer ici, et plus tard depuis la page du projet.":"Number and label of each task. You can edit or delete them here, and later from the project page.","Supprimer":"Delete","Ajouter une tâche":"Add a task","En validant, le projet est enregistré avec la date et l’heure, et transmis à l’administrateur.":"By submitting, the project is saved with the date and time and sent to the administrator.","Valider et soumettre le projet":"Confirm and submit the project","Logistique, informatique, mécanique…":"Logistics, IT, mechanics…","Numéro de la tâche":"Task number","Libellé de la tâche":"Task label","Libellé":"Label","Moyen de paiement":"Payment method","Envoyez":"Send","au":"to","Référence de la transaction (reçue par SMS)":"Transaction reference (received by SMS)","J’ai effectué le paiement":"I have made the payment","Postulez pour une formation de qualité à l’ESTLC":"Apply for quality training at ESTLC","Concours ESTLC":"ESTLC entrance exam","École supérieure de transport, de logistique et de commerce (ESTLC) de l’Université d’Ebolowa, à Ambam. Remplissez le formulaire avec soin, puis consultez les":"Higher School of Transport, Logistics and Commerce (ESTLC) of the University of Ebolowa, in Ambam. Fill in the form carefully, then read the","modalités":"terms","1. Informations personnelles":"1. Personal information","Prénom":"First name","Sexe":"Sex","Masculin":"Male","Féminin":"Female","Date de naissance":"Date of birth","Lieu de naissance":"Place of birth","Numéro de téléphone":"Phone number","Numéro de CNI ou passeport":"ID card or passport number","Date de délivrance":"Date of issue","Lieu de résidence":"Place of residence","Photo de portrait":"Portrait photo","Statut matrimonial":"Marital status","Célibataire":"Single","En couple":"In a relationship","Marié(e)":"Married","Première langue":"First language","Français":"French","Anglais":"English","Nationalité":"Nationality","Cameroun":"Cameroon","Afrique du Sud":"South Africa","Algérie":"Algeria","Bénin":"Benin","Cap-Vert":"Cape Verde","République centrafricaine":"Central African Republic","Comores":"Comoros","Côte d’Ivoire":"Côte d’Ivoire","Égypte":"Egypt","Érythrée":"Eritrea","Éthiopie":"Ethiopia","Gambie":"Gambia","Guinée":"Guinea","Guinée-Bissau":"Guinea-Bissau","Guinée équatoriale":"Equatorial Guinea","Libye":"Libya","Maroc":"Morocco","Maurice":"Mauritius","Mauritanie":"Mauritania","Namibie":"Namibia","République du Congo":"Republic of the Congo","République démocratique du Congo":"Democratic Republic of the Congo","Sao Tomé-et-Principe":"São Tomé and Príncipe","Sénégal":"Senegal","Somalie":"Somalia","Soudan":"Sudan","Soudan du Sud":"South Sudan","Tanzanie":"Tanzania","Tchad":"Chad","Tunisie":"Tunisia","Ouganda":"Uganda","Zambie":"Zambia","Région ou province":"Region or province","Département ou préfecture":"Department or prefecture","Avez-vous un handicap ?":"Do you have a disability?","Non":"No","Oui":"Yes","Description du handicap":"Description of the disability","2. Informations académiques":"2. Academic information","Filière d’admission":"Track of admission","Diplôme":"Diploma","Licence":"Bachelor’s degree","Autre diplôme équivalent":"Other equivalent diploma","Série ou spécialité":"Series or specialty","Année d’obtention du diplôme":"Year diploma obtained","Mention":"Grade","Passable":"Fair","Assez bien":"Fairly good","Bien":"Good","Très bien":"Very good","Parfait":"Perfect","Établissement d’obtention":"Institution where obtained","Pays d’obtention":"Country where obtained","3. Informations liées au concours":"3. Exam information","Centre d’examen":"Exam centre","Centre de dépôt":"Drop-off centre","Scolarité Ambam":"Registrar’s office Ambam","Site de formation":"Training site","ESTLC (École supérieure de transport, de logistique et de commerce)":"ESTLC (Higher School of Transport, Logistics and Commerce)","ISLAPE (Institut supérieur La Perle)":"ISLAPE (La Perle Higher Institute)","4. Informations complémentaires":"4. Additional information","Nom du père ou tuteur":"Name of father or guardian","Téléphone du père ou tuteur":"Phone of father or guardian","Nom de la mère ou tutrice":"Name of mother or guardian","Téléphone de la mère ou tutrice":"Phone of mother or guardian","5. Pièces justificatives fournies":"5. Supporting documents provided","Une photocopie certifiée de l’acte de naissance datant de moins de trois (03) mois":"A certified photocopy of the birth certificate issued less than three (03) months ago","Une photocopie certifiée du diplôme ou de l’attestation de réussite du Baccalauréat ou du GCE A/L (première année), ou du diplôme ou de l’attestation de licence (classique, professionnelle ou technologique), BTS, HND, DUT, DEUG ou d’un diplôme équivalent":"A certified photocopy of the diploma or certificate of success of the Baccalauréat or GCE A/L (first year), or of the bachelor’s diploma or certificate (general, professional or technological), BTS, HND, DUT, DEUG or an equivalent diploma","Un certificat médical délivré par un médecin fonctionnaire, datant de moins de trois (03) mois, certifiant que le candidat est apte à poursuivre des études supérieures":"A medical certificate issued by a government doctor, less than three (03) months old, certifying that the candidate is fit to pursue higher education","Quatre (04) photos 4x4 du candidat":"Four (04) 4x4 photos of the candidate","Le reçu de versement bancaire : 20 000 FCFA pour la 1re année et 25 000 FCFA pour la 3e année (droits d’inscription au concours de l’ESTLC, Université d’Ebolowa), à verser au compte CCA Cameroun n° 10039-10012-00272768601-40, dans les agences du Cameroun":"The bank deposit receipt: 20,000 FCFA for the 1st year and 25,000 FCFA for the 3rd year (ESTLC entrance exam registration fees, University of Ebolowa), to be paid into CCA Cameroun account no. 10039-10012-00272768601-40, at branches in Cameroon","Une enveloppe A4 timbrée au tarif réglementaire, portant l’adresse exacte du candidat":"An A4 envelope stamped at the standard rate, bearing the candidate’s exact address","Envoyer ma candidature":"Submit my application","Cours de répétition et remise à niveau":"Tutoring and catch-up classes","Cours à domicile ou non, par l’équipe EFX STUDYPLACE, à des coûts très abordables. Remplissez le formulaire avec soin et joignez les documents demandés.":"Classes at home or not, by the EFX STUDYPLACE team, at very affordable prices. Fill in the form carefully and attach the requested documents.","Vos informations":"Your information","Adresse":"Address","Matières ou niveau à renforcer":"Subjects or level to strengthen","Image lisible de votre CNI":"Readable image of your ID card","Photo claire de votre portrait":"Clear portrait photo","Formule de cours de répétition":"Tutoring plan","Choisissez votre formule":"Choose your plan","Paiement":"Payment","Montant à payer :":"Amount to pay:",". Envoyez-le par MTN Mobile Money au":". Send it by MTN Mobile Money to","ou par Orange Money au":"or by Orange Money to",", puis saisissez la référence reçue par SMS. Votre dossier est validé après vérification du paiement.":", then enter the reference received by SMS. Your file is validated after the payment is verified.","Référence de la transaction":"Transaction reference","Envoyer ma demande":"Send my request","Mon parcours":"My journey","· filière":"· track","Mon profil":"My profile","Changer la photo de profil":"Change profile photo","Enregistrer les modifications":"Save changes","Changer le mot de passe":"Change password","Modifier le mot de passe":"Update password","Mes certificats et attestations":"My certificates and attestations","Attestation de fin de cours":"Course completion attestation","Télécharger l’attestation":"Download the attestation","Aucun abonnement actif.":"No active subscription.","S’abonner":"Subscribe","Prolonger":"Extend","Se déconnecter":"Log out","Mes candidatures":"My applications","validée":"validated","Fiche d’inscription (PDF)":"Registration form (PDF)","Mes paiements et factures":"My payments and invoices","Aucune donnée.":"No data.","Nouveau mot de passe (8 caractères minimum)":"New password (8 characters minimum)","Tout supprimer":"Delete all","nouveau":"new","Cette section est accessible sur demande, avec l’accord de l’administrateur.":"This section is available on request, with the administrator’s approval.","Demander l’accès":"Request access","Aucun contenu pour votre classe pour le moment.":"No content for your class yet.","Rechercher…":"Search…","Une prime vous donne une réduction sur votre prochain réabonnement.":"A bonus gives you a discount on your next renewal.","disponible":"available","utilisée":"used","Utiliser maintenant":"Use now","Cette page est réservée aux enseignants désignés par l’administrateur.":"This page is reserved for teachers appointed by the administrator.","La page Cours est réservée aux étudiants. Retrouvez vos contenus dans":"The Courses page is reserved for students. Find your content in","et":"and","(cours de répétition de votre classe).":"(tutoring for your class).","Aucun résultat. Essayez d’autres mots (matière, filière, année, titre…).":"No results. Try other words (subject, track, year, title…).","Le contenu de cette formation est réservé à ses membres.":"The content of this training is reserved for its members.","Mon niveau":"My level","Choisissez votre niveau et votre filière (une seule fois). Ils déterminent les cours que vous pouvez télécharger.":"Choose your level and track (only once). They determine which courses you can download.","Enregistrer":"Save","Cette page est réservée aux personnes dont l’inscription aux cours de répétition est validée.":"This page is reserved for people whose tutoring registration is validated.","S’inscrire aux cours de répétition":"Sign up for tutoring classes","Aucune prime pour le moment.":"No bonuses yet.","Aucune formation ne vous est encore attribuée.":"No training course has been assigned to you yet.","Mes cours déposés":"My uploaded courses","en attente":"pending","Téléchargement réservé à votre niveau et à votre filière":"Download restricted to your level and track","Configuration requise":"Setup required","La base de données n’est pas connectée : renseignez l’URL et la clé Supabase au début du script de index.html (après avoir exécuté schema.sql), et vérifiez votre connexion internet.":"The database is not connected: enter the Supabase URL and key at the start of the index.html script (after running schema.sql), and check your internet connection.","Votre demande de passage au niveau supérieur est en attente de validation.":"Your request to move up a level is awaiting validation.","Votre demande de passage au niveau supérieur est en attente de validation par l’administrateur.":"Your request to move up a level is awaiting validation by the administrator.","Faire ma demande":"Make my request","Voir la vidéo":"Watch the video","Aucun cours pour cette sélection.":"No courses for this selection.","Prix indicatif :":"Indicative price:","Informations":"Information","Région":"Region","Département":"Department","Choisir d’abord une région":"Choose a region first","Votre compte est suspendu temporairement.":"Your account is temporarily suspended.","Contactez l’administrateur :":"Contact the administrator:","Catégorie":"Category","Lycée":"Secondary school","Primaire":"Primary school","Classe":"Class","Choisir d’abord la catégorie":"Choose the category first","Votre numéro de téléphone sert d’identifiant de connexion.":"Your phone number is your login ID.","Télécharger l’application":"Download the app","Ajoutez un raccourci sur l’écran d’accueil de votre téléphone : le site s’ouvre comme une application, en plein écran.":"Add a shortcut to your phone’s home screen: the site opens like an app, in full screen.","L’application est déjà installée sur cet appareil.":"The app is already installed on this device.","Installer l’application":"Install the app","Ouvrez ce site dans":"Open this site in","Appuyez sur le bouton":"Tap the","Partager":"Share","(carré avec une flèche).":"(square with an arrow).","Choisissez":"Choose","Sur l’écran d’accueil":"Add to Home Screen",", puis":", then","Ajouter":"Add","Appuyez sur le menu":"Tap the menu","en haut à droite.":"at the top right.","Ajouter à l’écran d’accueil":"Add to Home screen","Confirmez avec":"Confirm with","Installer":"Install","Chargement…":"Loading…","Tapez un mot : matière, filière, année académique (ex. 2024-2025), titre d’un livre, d’une épreuve ou d’un projet.":"Type a word: subject, track, academic year (e.g. 2024-2025), title of a book, an exam or a project.","Demande en attente":"Request pending","Demande refusée":"Request declined","Demander à rejoindre":"Ask to join","Projet introuvable.":"Project not found.","Retour aux projets":"Back to projects","Le détail du projet est réservé à ses membres.":"Project details are reserved for its members.","Votre demande est en attente de validation.":"Your request is awaiting validation.","Votre demande a été refusée.":"Your request was declined.","Description":"Description","Télécharger la feuille de route":"Download the roadmap","Tâches":"Tasks","Tâche":"Task","État":"Status","Ajouter la tâche":"Add the task","Progression":"Progress","Où en êtes-vous par rapport à la feuille de route ?":"Where are you compared with the roadmap?","Tâche terminée (facultatif)":"Completed task (optional)","Aucune":"None","Fichier (facultatif)":"File (optional)","Envoyer la progression":"Send progress","Télécharger le fichier":"Download the file","Aucune progression envoyée pour le moment.":"No progress sent yet.","Équipe":"Team","Demandes pour rejoindre":"Requests to join","Accepter":"Accept","Refuser":"Decline","porteur du projet":"project owner","membre":"member","Accès réservé au propriétaire de la plateforme.":"Access reserved for the platform owner.","Accéder au tableau de bord":"Go to the dashboard","Connexion utilisateur":"User login","Nouveau mot de passe":"New password","Votre dernière demande de passage n’a pas été validée.":"Your last level-up request was not approved.","Image du relevé de notes":"Image of your transcript","Vous redoublez ?":"Are you repeating the year?","Facture (PDF)":"Invoice (PDF)","Prévenir aussi l’administrateur sur WhatsApp":"Also notify the administrator on WhatsApp","Demande enregistrée.":"Request recorded.","Statut":"Status","Étudiant":"Student","Élève":"Pupil","Enseignant":"Teacher","Université":"University","Classe (élèves)":"Class (pupils)","Niveau (étudiants)":"Level (students)","Filière (étudiants)":"Track (students)","Ouvrir le fichier":"Open the file",": choisissez l’année académique, le niveau et la filière. Vous pouvez aussi utiliser":": choose the academic year, level and track. You can also use","la recherche":"the search",". Les modalités sont sur":". The terms are on","ce formulaire":"this form","Voir tous les résultats":"See all results","Lire la suite sur Wikipédia":"Read more on Wikipedia","Source : Wikipédia":"Source: Wikipedia","Annonce introuvable.":"Announcement not found.","Lien associé":"Related link","Aucun contenu supplémentaire pour le moment.":"No additional content yet.","Aucun message pour le moment.":"No messages yet.","Accès réservé":"Restricted access","Votre précédente demande n’a pas été acceptée. Vous pouvez en faire une nouvelle.":"Your previous request was not accepted. You can make a new one.","Votre demande est en attente de validation par l’administrateur.":"Your request is awaiting validation by the administrator.","Le contenu n’est pas encore disponible.":"The content is not available yet.","Document personnel : consultation seule, ne pas diffuser.":"Personal document: view only, do not share.","Aucune formation pour le moment.":"No training courses yet.","Formation introuvable.":"Training not found.","Retour":"Back","Aucun contenu publié pour le moment.":"No published content yet.","Déposer un cours":"Upload a course","Matière":"Subject","Niveau ou classe concerné":"Level or class concerned","Titre du cours":"Course title","Fichier (Word, PDF, vidéo, audio, image…)":"File (Word, PDF, video, audio, image…)","Envoyer le cours":"Send the course","Logo EFX":"EFX logo","Logo EFX STUDYPLACE":"EFX STUDYPLACE logo","Carte de visite EFX SCREEN":"EFX SCREEN business card","Numéro":"Number","Nouvelle tâche":"New task","Aperçu":"Preview","Signature":"Signature","Votre compte est suspendu temporairement":"Your account is temporarily suspended","Un abonnement actif est requis pour ce document":"An active subscription is required for this document","Accès refusé : abonnement requis":"Access denied: subscription required","Le téléchargement est réservé aux cours de votre niveau et de votre filière":"Downloads are restricted to courses of your level and track","Commande indisponible : la base de données n’est pas connectée":"Ordering unavailable: the database is not connected","Commande envoyée":"Order sent","Paiement enregistré, en attente de validation":"Payment recorded, awaiting validation","Envoyé avec succès. Retrouvez votre dossier dans « Mon compte ».":"Sent successfully. Find your file in “My account”.","Message envoyé":"Message sent","Envoi impossible : écrivez-nous directement par e-mail":"Could not send: please write to us directly by email","Ce compte n’a pas les droits d’administrateur":"This account does not have administrator rights","Connexion réussie":"Logged in successfully","Saisissez d’abord votre e-mail":"Enter your email first","Les comptes élèves se réinitialisent auprès de l’administrateur : écrivez-lui sur WhatsApp au 689054370":"Pupil accounts are reset by the administrator: write to them on WhatsApp at 689054370","Un lien de réinitialisation a été envoyé à cette adresse":"A reset link has been sent to this address","Saisissez un numéro de téléphone valide : c’est votre identifiant":"Enter a valid phone number: it is your login ID","Photo illisible : choisissez une image (JPG, PNG ou WebP)":"Unreadable photo: choose an image (JPG, PNG or WebP)","Compte créé":"Account created","Compte créé. Connectez-vous avec votre numéro de téléphone.":"Account created. Log in with your phone number.","Compte créé. Confirmez votre e-mail avec le lien reçu, puis connectez-vous.":"Account created. Confirm your email with the link received, then log in.","Demande envoyée":"Request sent","Fichier indisponible":"File unavailable","Tâche modifiée":"Task updated","Supprimer cette tâche ?":"Delete this task?","Supprimer définitivement ce projet, ses tâches et ses fichiers ?":"Permanently delete this project, its tasks and its files?","Projet supprimé":"Project deleted","Chaque tâche doit avoir un numéro et un libellé":"Every task needs a number and a label","Les numéros de tâches doivent être différents":"Task numbers must be different","Projet enregistré":"Project saved","Projet":"Project","Progression envoyée":"Progress sent","Mot de passe modifié":"Password changed","Niveau enregistré":"Level saved","Demande envoyée : l’administrateur va consulter votre relevé":"Request sent: the administrator will review your transcript","Confirmer que vous restez au même niveau pour la nouvelle année ?":"Confirm that you are staying at the same level for the new year?","Le module PDF n’est pas chargé : vérifiez votre connexion internet puis rechargez la page":"The PDF module is not loaded: check your internet connection and reload the page","Profil modifié":"Profile updated","Relevé indisponible":"Transcript unavailable","Supprimer tous les messages de votre messagerie ?":"Delete all messages from your inbox?","Supprimer définitivement cet élément ?":"Permanently delete this item?","Message enregistré":"Message saved","Un abonnement actif est requis":"An active subscription is required","Image illisible":"Unreadable image","Choisissez une image":"Choose an image","Photo":"Photo","Chargement des cours…":"Loading courses…","Paiement enregistré":"Payment recorded","Cette référence a déjà été utilisée":"This reference has already been used","Bonjour ! Je suis EFX. Posez-moi une question sur les cours, les abonnements, les projets ou la culture.":"Hello! I am EFX. Ask me a question about courses, subscriptions, projects or culture.","Voici ce que j’ai trouvé :":"Here is what I found:","Avec plaisir ! N’hésitez pas si vous avez d’autres questions.":"My pleasure! Feel free to ask if you have other questions.","À bientôt ! Bon courage dans vos études.":"See you soon! Good luck with your studies.","Date":"Date","Type":"Type","Montant":"Amount","Moyen":"Method","Référence":"Reference","Objet":"Item","Titre":"Title","Je cherche…":"Searching…","Voici ce que j’ai trouvé dans le site :":"Here is what I found on the site:","repetition":"tutoring","concours":"entrance exam","formation":"training","abonnement":"subscription","candidature":"application","Bonjour ! Je suis EFX. Posez-moi une question sur les cours, les abonnements, les projets, ou même de culture générale.":"Hello! I am EFX. Ask me a question about courses, subscriptions, projects, or even general knowledge.","Assimilés":"Peers","Conversations":"Conversations","Notifications":"Notifications","S’associer":"Connect","Discuter":"Chat","Se dissocier":"Disconnect","Demandes reçues":"Requests received","Mes assimilés":"My peers","Autres membres":"Other members","Voici les élèves de votre classe.":"Here are the pupils in your class.","Voici les étudiants de votre niveau.":"Here are the students at your level.","Cliquez sur « S’associer » : lorsque la demande est acceptée, vous pouvez discuter ensemble.":"Click “Connect”: once the request is accepted, you can chat together.","Seuls votre nom, votre photo et votre classe ou niveau sont visibles par vos assimilés.":"Only your name, photo and class or level are visible to your peers.","Rechercher un membre…":"Search for a member…","Aucun autre membre de votre classe ou de votre niveau pour le moment.":"No other member of your class or level yet.","Cette page est destinée aux élèves et aux étudiants.":"This page is for pupils and students.","Discussion":"Chat","Discussion de l’équipe":"Team chat","Retour à la messagerie":"Back to messages","Cette conversation n’est pas disponible.":"This conversation is not available.","Votre message…":"Your message…","Aucun message. Écrivez le premier !":"No messages yet. Write the first one!","Moi":"Me","Répondre":"Reply","projet":"project","direct":"direct","Aucun message":"No message","Aucune conversation. Associez-vous à des membres de votre classe ou niveau dans":"No conversations yet. Connect with members of your class or level in","Vous êtes maintenant associés":"You are now connected","Mettre fin à cette association ?":"End this association?","Association supprimée":"Association ended","Inscrivez-vous aux cours de répétition.":"Sign up for tutoring classes.","Rubrique « Assimilés » et discussions : les membres de votre classe ou de votre niveau voient votre nom et votre photo de profil, et ne peuvent vous écrire qu’après que vous avez accepté de vous associer. Vous pouvez mettre fin à une association à tout moment. L’administrateur peut consulter les discussions pour modérer la plateforme.":"“Peers” section and chats: members of your class or level see your name and profile photo, and can only write to you after you have agreed to connect. You can end an association at any time. The administrator can view chats to moderate the platform.","Établissements":"Institutions","Découvrez les établissements partenaires et leurs activités.":"Discover our partner institutions and their activities.","Rechercher un établissement…":"Search for an institution…","Aucun établissement pour le moment.":"No institutions yet.","Voir les activités":"See activities","Établissement introuvable.":"Institution not found.","Retour aux établissements":"Back to institutions","Activités":"Activities","Aucune activité pour le moment.":"No activities yet.","Site web :":"Website:","En savoir plus":"Learn more","Contacter sur WhatsApp":"Contact on WhatsApp","École primaire":"Primary school","Collège":"Secondary school","Institut supérieur":"Higher institute","Centre de formation":"Training centre","Entreprise":"Company","Association":"Association","Chercher sur Google":"Search on Google","Je ne peux pas interroger Google directement depuis le site, mais voici la recherche prête :":"I cannot query Google directly from the site, but here is the search ready:","Voici la recherche Google prête :":"Here is the Google search ready:","Votre téléphone (facultatif)":"Your phone (optional)","Indiquez un e-mail ou un téléphone pour recevoir la réponse.":"Enter an email or a phone number to receive the reply.","Indiquez un e-mail ou un téléphone pour recevoir la réponse":"Enter an email or a phone number to receive the reply","Message envoyé : la réponse arrivera dans votre messagerie":"Message sent: the reply will arrive in your inbox","Message envoyé : nous vous répondrons par e-mail ou par téléphone":"Message sent: we will reply by email or phone","Messages du formulaire de contact":"Contact form messages","Aucun message reçu par le formulaire de contact.":"No message received through the contact form.","Votre réponse :":"Your reply:","Envoyer la réponse":"Send the reply","Votre réponse…":"Your reply…","répondu":"answered","lu":"read","visiteur":"visitor","Votre message arrive dans la messagerie de l’administrateur, qui vous répond":"Your message goes to the administrator’s inbox, who replies","dans votre messagerie":"in your inbox","par e-mail ou par téléphone":"by email or phone","Réponse envoyée dans la messagerie de l’utilisateur":"Reply sent to the user’s inbox","Vérifier un document":"Verify a document","Vérification d’un document":"Document verification","Saisissez le code de validation imprimé sur le certificat ou l’attestation, ou scannez son QR code.":"Enter the validation code printed on the certificate or attestation, or scan its QR code.","Code de validation":"Validation code","Vérifier":"Verify","Document authentique":"Authentic document","Certificat de formation":"Training certificate","Délivré à :":"Issued to:","Aucun document trouvé":"No document found","Ce code ne correspond à aucun document délivré par EFX STUDYPLACE.":"This code does not match any document issued by EFX STUDYPLACE.","Vérification indisponible : la base de données n’est pas connectée.":"Verification unavailable: the database is not connected."};
const ENP=[
 [/^Niveau (\d)$/,'Level $1'],[/^Niveau (\d) · (.+)$/,'Level $1 · $2'],[/^Semestre ([IVX]+)$/,'Semester $1'],[/^(\d+) mois$/,'$1 months'],
 [/^(\d+)\/(\d+) tâches terminées$/,'$1/$2 tasks completed'],[/^(\d+)\/(\d+) tâches$/,'$1/$2 tasks'],
 [/^actif jusqu’au (.+)\.$/,'active until $1.'],
 [/^Contenus de votre niveau ou de votre classe \((.+)\)\.$/,'Content for your level or class ($1).'],[/^Tous les contenus\.$/,'All content.'],
 [/^Prime active : (\d+) % de réduction sur votre prochain abonnement\.$/,'Bonus active: $1% discount on your next subscription.'],
 [/^(\d+) % de réduction$/,'$1% discount'],[/^Attribuée le (.+)$/,'Granted on $1'],
 [/^Commander : (.+)$/,'Order: $1'],[/^Commander · (.+)$/,'Order · $1'],[/^Durée : (.+)$/,'Duration: $1'],
 [/^par (.+) · soumis le (.+)$/,'by $1 · submitted on $2'],[/^terminé le (.+)$/,'completed on $1'],[/^en cours$/,'in progress'],[/^terminé$/,'completed'],
 [/^(.+) \(toute la catégorie\)$/,'$1 (entire category)'],[/^(.+) \((\w+), niveau (\d)\)$/,'$1 ($2, level $3)'],
 [/^([\w ]+) · premium$/,'$1 · premium'],[/^(\d+) nouveau\(x\)$/,'$1 new'],[/^Du (.+) au (.+)$/,'From $1 to $2'],[/^Le (\d.+)$/,'On $1'],[/^gratuit$/,'free'],[/^abonnés$/,'subscribers'],[/^premium$/,'premium'],[/^Niveau (\d)\s*$/,'Level $1']
];
function tr(str){
  if(LANG!=='en'||str==null)return str;
  const m=String(str).match(/^(\s*)([\s\S]*?)(\s*)$/);if(!m)return str;
  const core=m[2].replace(/\s+/g,' ');if(!core)return str;
  let r=EN[core];
  if(r===undefined)for(const[re,rep]of ENP){if(re.test(core)){r=core.replace(re,rep);break}}
  if(r===undefined){const mm=core.match(/^(.+?) : (.+ FCFA)$/);if(mm&&EN[mm[1]]!==undefined)r=EN[mm[1]]+': '+mm[2]}
  return r===undefined?str:m[1]+r+m[3];
}
{const _cf=window.confirm.bind(window),_pr=window.prompt.bind(window);window.confirm=m=>_cf(tr(m));window.prompt=(m,d)=>_pr(tr(m),d)}

const PLANS=[{id:'mensuel',label:'Mensuel',price:3000},{id:'trimestriel',label:'Trimestriel',price:8500},{id:'semestriel',label:'Semestriel',price:17000},{id:'annuel',label:'Annuel',price:34000}];
const PLANS_ELEVE=[{id:'eleve-mensuel',label:'Mensuel',price:1000},{id:'eleve-trimestriel',label:'Trimestriel',price:2500},{id:'eleve-semestriel',label:'Semestriel',price:5000},{id:'eleve-annuel',label:'Annuel',price:11000}];
const PLANS_ENS=[{id:'ens-mensuel',label:'Mensuel',price:3000},{id:'ens-trimestriel',label:'Trimestriel',price:8500},{id:'ens-semestriel',label:'Semestriel',price:17000},{id:'ens-annuel',label:'Annuel',price:34000}];
const PLANS_ETAB=[{id:'etab-mensuel',label:'Mensuel',price:3000},{id:'etab-trimestriel',label:'Trimestriel',price:8500},{id:'etab-semestriel',label:'Semestriel',price:17000},{id:'etab-annuel',label:'Annuel',price:34000}];
[PLANS,PLANS_ELEVE,PLANS_ENS,PLANS_ETAB].forEach(a=>a.forEach((p,i)=>p.months=[1,3,6,12][i]));
const revHead=r=>{const u=!r.is_anonymous&&r.avatar_path?avUrl(r.avatar_path):'';return `<div class="row" style="align-items:center;gap:.6rem">${u?`<img src="${esc(u)}" alt="" loading="lazy" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:'<span style="width:44px;height:44px;border-radius:50%;background:var(--soft);display:inline-flex;align-items:center;justify-content:center">👤</span>'}<b>${esc(r.display_name||'Visiteur')}</b></div>`};
const PAYM=[];
const payList=()=>{if(!PAYM.length)PAYM.push({key:'mtn',label:'MTN Mobile Money',number:CFG.mtn},{key:'orange',label:'Orange Money',number:CFG.om});return PAYM};
const payOpts=()=>payList().map(m=>`<option value="${m.key}">${m.label}</option>`).join('');
const payM=k=>payList().find(x=>x.key===k)||payList()[0];
const ALLPLANS=[...PLANS,...PLANS_ELEVE,...PLANS_ENS,...PLANS_ETAB];
const AUDL=p=>/^eleve-/.test(p.id)?'Élève':/^ens-/.test(p.id)?'Enseignant':/^etab-/.test(p.id)?'Établissement':'Étudiant';
const EFX_PUBLIC=new Set(['accueil','connexion','inscription','confidentialite','nouveau-mot-de-passe','admin-login','verification','contact','modalites']);
const isPupil=()=>profile?.statut==='eleve'&&!admin;
const myPlans=()=>profile?.statut==='eleve'?PLANS_ELEVE:profile?.statut==='enseignant'?PLANS_ENS:(profile?.statut==='etablissement'||profile?.is_establishment_manager)?PLANS_ETAB:PLANS;
const PSEUDO='eleves.efxstudyplace.com';
const CLASSES={lycee:['6e','5e','4e','3e','2nde','1ère','Terminale'],primaire:['SIL','CP','CE1','CE2','CM1','CM2']};
const digits=t=>String(t||'').replace(/\D/g,'').replace(/^237(?=\d{9}$)/,'');
const pseudo=t=>digits(t)+'@'+PSEUDO;
const pseudoAlt=t=>'efxscreenm+e'+digits(t)+'@gmail.com'; // secours si Supabase refuse le premier domaine
const devAdmin=()=>{try{return localStorage.getItem('efx_admin_dev')==='1'}catch(x){return false}};
// Visibilité d'un contenu selon le statut, la classe ou le niveau (les fichiers « publics » sont visibles par tous)
const canSee=c=>{
  if(admin)return true;
  const a=c.audience||'tous';if(c.is_public||a==='tous')return true;
  if(!profile||profile.statut!==a)return false;
  const cl=String(c.classe||'').split(',').map(x=>x.trim()).filter(Boolean);
  return !cl.length||cl.includes(a==='eleve'?profile.classe:'N'+profile.niveau);
};
// Téléchargement des cours : réservé au niveau et à la filière de l'étudiant (les autres cours restent consultables)
const canDl=c=>{
  if(admin)return true;
  if((c.section||'cours')!=='cours'||!c.filiere||!c.niveau)return true;
  return !!profile&&profile.statut==='etudiant'&&+profile.niveau===+c.niveau&&profile.filiere===c.filiere;
};
const dlBtn=c=>canDl(c)?`<button class="btn sm alt" onclick="dlFile(${c.id})">Télécharger</button>`:'<span class="small">Téléchargement réservé à votre niveau et à votre filière</span>';
let _myPays=[],_myApps=[],_admPays=[],_rep=false,_dip=null,_sel=null,_pl=[],_svdb=[],_lvlReq=null,_susp=false,_uid=null;
const isApp=()=>matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();_dip=e;nav();if(location.hash==='#/application')R.application()});
window.addEventListener('appinstalled',()=>{_dip=null;nav();if(location.hash==='#/application')R.application()});
let user=null,admin=false,sub=null,profile=null,_c=[],_apps=[],_idx={};
const CAT0=[[["TTL"],1,[["UE11","111","E.P.S 1"],["UE11","112","ANGLAIS 1"],["UE11","113","FRANÇAIS 1"],["UE11","114","DROIT 1"],["UE12","121","INFORMATIQUE 1"],["UE12","122","PROB.STAT.DESC"],["UE12","123","PHYSIQUES 1"],["UE13","131","INTRO.LOGISTIQUE"],["UE13","132","ECÔ.GENERALE"],["UE13","133","GEST.COMPTABLE"]]],[["TTL"],2,[["UE21","211","STAT.INFER"],["UE21","212","INFORMATIQUE 2"],["UE21","213","PHYSIQUES 2"],["UE21","214","MATHEMATIQUES 1"],["UE22","221","INTRO.SUPPLY.CHAIN"],["UE22","222","GÉO.FLUX"],["UE22","223","BASE.OPTIM.SIMU"],["UE22","224","MODES.TRANSPORTS"],["UE23","231","T.PRATIQUES 1"],["UE23","232","THERMOCHIMIE"]]],[["GLTCO"],1,[["UE11","111","E.P.S 1"],["UE11","112","ANGLAIS 1"],["UE11","113","FRANÇAIS 1"],["UE11","114","DROIT 1"],["UE12","121","INFORMATIQUE 1"],["UE12","122","PROB.STAT.DESC"],["UE12","123","PHYSIQUES 1"],["UE13","131","INTRO.LOGISTIQUE"],["UE13","132","ECÔ.GENERALE"],["UE13","133","GEST.COMPTABLE"]]],[["GLTCO"],2,[["UE21","211","STAT.INFER"],["UE21","212","INFORMATIQUE 2"],["UE21","213","PHYSIQUES 2"],["UE21","214","MATHEMATIQUES 1"],["UE22","221","INTRO.SUPPLY.CHAIN"],["UE22","222","GÉO.FLUX"],["UE22","223","BASE.OPTIM.SIMU"],["UE22","224","MODES.TRANSPORTS"],["UE23","231","T.PRATIQUES 1"],["UE23","232","THERMOCHIMIE"]]],[["TTL"],3,[["UE31","311","STAGE.OUVRIER"],["UE31","312","E.P.S 2"],["UE31","313","ANGLAIS 2"],["UE31","314","FRANÇAIS 2"],["UE31","315","DROIT2"],["UE32","321","INFORMATIQUE 3"],["UE32","322","PHYSIQUES 3"],["UE32","323","MATHEMATIQUES 2"],["UE33","331","MARK.TRANSP"],["UE33","332","GEST.ENT.COND"],["UE33","333","T.PRATIQUES 2"]]],[["TTL"],4,[["UE41","411","SYST.LOGISTIQUE"],["UE41","412","LOGISTIQUE.IN'L"],["UE41","413","GEST.PROD.PRODUC"],["UE41","414","GEST.STOCK.APPRO"],["UE42","421","INFORMATIQUE 4"],["UE42","422","MATHEMATIQUES 3"],["UE42","423","INTRO À LA R.O"],["UE42","424","PHYSIQUE 4"],["UE43","431","ETHIQUE.PRO"],["UE43","432","T.PRATIQUES 3"]]],[["GLTCO"],3,[["UE31","311","STAGE.OUVRIER"],["UE31","312","E.P.S 2"],["UE31","313","ANGLAIS 2"],["UE31","314","FRANÇAIS 2"],["UE31","315","DROIT2"],["UE32","321","INFORMATIQUE 3"],["UE32","322","PHYSIQUES 3"],["UE32","323","MATHEMATIQUES 2"],["UE33","331","MARK.TRANSP"],["UE33","332","GEST.ENT.COND"],["UE33","333","T.PRATIQUES 2"]]],[["GLTCO"],4,[["UE41","411","SYST.LOGISTIQUE"],["UE41","412","LOGISTIQUE.IN'L"],["UE41","413","GEST.PROD.PRODUC"],["UE41","414","GEST.STOCK.APPRO"],["UE42","421","INFORMATIQUE 4"],["UE42","422","MATHEMATIQUES 3"],["UE42","423","INTRO À LA R.O"],["UE42","424","PHYSIQUE 4"],["UE43","431","ETHIQUE.PRO"],["UE43","432","T.PRATIQUES 3"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],5,[["UE51","511","E.P.S 1"],["UE51","512","ANGLAIS 1"],["UE51","513","FRANÇAIS 1"],["UE51","514","DROIT 1"],["UE52","521","INFORMATIQUE 1"],["UE52","522","PROB.STAT.DESC"],["UE52","523","PHYSIQUES 1"],["UE53","531","INTRO.LOGISTIQUE"],["UE53","532","ECÔ.GENERALE"],["UE53","533","GEST.COMPTABLE"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],6,[["UE61","611","STAT.INFER"],["UE61","612","INFORMATIQUE 2"],["UE61","613","PHYSIQUES 2"],["UE61","614","MATHEMATIQUES 1"],["UE62","621","INTRO.SUPPLY.CHAIN"],["UE62","622","GÉO.FLUX"],["UE62","623","BASE.OPTIM.SIMU"],["UE62","624","MODES.TRANSPORTS"],["UE63","631","T.PRATIQUES 1"],["UE63","632","THERMOCHIMIE"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],7,[["UE71","711","E.P.S 1"],["UE71","712","ANGLAIS 1"],["UE71","713","FRANÇAIS 1"],["UE71","714","DROIT 1"],["UE72","721","INFORMATIQUE 1"],["UE72","722","PROB.STAT.DESC"],["UE72","723","PHYSIQUES 1"],["UE73","731","INTRO.LOGISTIQUE"],["UE73","732","ECÔ.GENERALE"],["UE73","733","GEST.COMPTABLE"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],8,[["UE81","811","STAT.INFER"],["UE81","812","INFORMATIQUE 2"],["UE81","813","PHYSIQUES 2"],["UE81","814","MATHEMATIQUES 1"],["UE82","821","INTRO.SUPPLY.CHAIN"],["UE82","822","GÉO.FLUX"],["UE82","823","BASE.OPTIM.SIMU"],["UE82","824","MODES.TRANSPORTS"],["UE83","831","T.PRATIQUES 1"],["UE83","832","THERMOCHIMIE"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],9,[["UE91","911","E.P.S 1"],["UE91","912","ANGLAIS 1"],["UE91","913","FRANÇAIS 1"],["UE91","914","DROIT 1"],["UE92","921","INFORMATIQUE 1"],["UE92","922","PROB.STAT.DESC"],["UE92","923","PHYSIQUES 1"],["UE93","931","INTRO.LOGISTIQUE"],["UE93","932","ECÔ.GENERALE"],["UE93","933","GEST.COMPTABLE"]]],[["AMA","GSI","TCT","GDT","GCIM","MFT","MLS"],10,[["UE101","1011","STAT.INFER"],["UE101","1012","INFORMATIQUE 2"],["UE101","1013","PHYSIQUES 2"],["UE101","1014","MATHEMATIQUES 1"],["UE102","1021","INTRO.SUPPLY.CHAIN"],["UE102","1022","GÉO.FLUX"],["UE102","1023","BASE.OPTIM.SIMU"],["UE102","1024","MODES.TRANSPORTS"],["UE103","1031","T.PRATIQUES 1"],["UE103","1032","THERMOCHIMIE"]]]];
const CAM={'Adamaoua':['Djérem','Faro-et-Déo','Mayo-Banyo','Mbéré','Vina'],'Centre':['Haute-Sanaga','Lekié','Mbam-et-Inoubou','Mbam-et-Kim','Méfou-et-Afamba','Méfou-et-Akono','Mfoundi','Nyong-et-Kéllé','Nyong-et-Mfoumou','Nyong-et-So’o'],'Est':['Boumba-et-Ngoko','Haut-Nyong','Kadey','Lom-et-Djérem'],'Extrême-Nord':['Diamaré','Logone-et-Chari','Mayo-Danay','Mayo-Kani','Mayo-Sava','Mayo-Tsanaga'],'Littoral':['Moungo','Nkam','Sanaga-Maritime','Wouri'],'Nord':['Bénoué','Faro','Mayo-Louti','Mayo-Rey'],'Nord-Ouest':['Boyo','Bui','Donga-Mantung','Menchum','Mezam','Momo','Ngoketunjia'],'Ouest':['Bamboutos','Haut-Nkam','Hauts-Plateaux','Koung-Khi','Menoua','Mifi','Ndé','Noun'],'Sud':['Dja-et-Lobo','Mvila','Océan','Vallée-du-Ntem'],'Sud-Ouest':['Fako','Koupé-Manengouba','Lebialem','Manyu','Meme','Ndian']};
const PAYS='Cameroun,Afrique du Sud,Algérie,Angola,Bénin,Botswana,Burkina Faso,Burundi,Cap-Vert,République centrafricaine,Comores,Côte d’Ivoire,Djibouti,Égypte,Érythrée,Eswatini,Éthiopie,Gabon,Gambie,Ghana,Guinée,Guinée-Bissau,Guinée équatoriale,Kenya,Lesotho,Liberia,Libye,Madagascar,Malawi,Mali,Maroc,Maurice,Mauritanie,Mozambique,Namibie,Niger,Nigeria,Rwanda,République du Congo,République démocratique du Congo,Sao Tomé-et-Principe,Sénégal,Seychelles,Sierra Leone,Somalie,Soudan,Soudan du Sud,Tanzanie,Tchad,Togo,Tunisie,Ouganda,Zambie,Zimbabwe'.split(',');
const YEARS=[];for(let y=(new Date().getMonth()>=7?new Date().getFullYear():new Date().getFullYear()-1);y>=2023;y--)YEARS.push(y+'-'+(y+1));
let _yr=YEARS[0];
const ysel=()=>`<label>Année académique<select id="cy">${YEARS.map(y=>`<option ${y===_yr?'selected':''}>${y}</option>`).join('')}</select></label>`;
let CAT=CAT0;
const mkECS=()=>new Set(CAT.flatMap(([fs,s,rows])=>fs.flatMap(f=>rows.map(r=>'EC'+f+r[1]))));
let ECS=mkECS(),_catOK=false,_cn=1,_cf='TTL',_users=[];
const SV=[['Bureautique',['Impressions et photocopies de documents','Rédaction et mise en forme : mémoires, exposés, rapports de stage, rapports de travaux pratiques, demandes d’emploi ou de stage, CV…','Reliure et conception de cahiers et documents personnalisés','Inscriptions et préinscriptions en ligne (concours, universités…)']],['Infographie',['Conception d’affiches','Billets d’invitation','Cartes de visite','Spots et affiches publicitaires']],['Programmation',['Programmation et design web (JavaScript, HTML, CSS et frameworks)','Programmation C et Python']],['Éducation',['Prépas concours 2026-2027','Cours de répétition (secondaire, 1re et 2e année du supérieur)']],['Pâtisserie et restauration',['Pancakes, gâteaux d’anniversaire, beignets, biscuits…','Plats spéciaux et plats traditionnels','Buffets de cérémonie']],['Télécom et réseaux',['Services d’identification (Orange et MTN)','Orange Money et MTN Mobile Money']],['Autres services',['Achats et paiements en ligne','Paiements internationaux (Cameroun - étranger)']]];

const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fmt=n=>Number(n).toLocaleString(LOC)+' FCFA';
const dt=d=>new Date(d).toLocaleDateString(LOC);
const q=async p=>(await p).data||[];
const set=h=>{$('#app').innerHTML=h};
const toast=(m,e,ms)=>{const t=$('#toast');t.textContent=tr(m);t.className='show'+(e?' err':'');clearTimeout(t._t);t._t=setTimeout(()=>t.className='',ms||3800)};
const need=()=>{if(ok)return false;set('<div class="card"><h2>Configuration requise</h2><p>La base de données n’est pas connectée : renseignez l’URL et la clé Supabase au début du script de index.html (après avoir exécuté schema.sql), et vérifiez votre connexion internet.</p></div>');return true};
const COLS={created_at:'Date',type:'Type',kind:'Type',statut:'Statut',status:'Statut',etat:'État',amount:'Montant',method:'Moyen',tx_ref:'Référence',objet:'Objet',title:'Titre',matiere:'Matière',niveau:'Niveau',plan_id:'Formule',full_name:'Nom',name:'Nom',email:'E-mail',phone:'Téléphone',quantity:'Quantité',details:'Précisions',label:'Libellé',value:'Valeur',url:'Lien',rate:'Taux',reason:'Motif',sort_order:'Ordre',price:'Prix',id:'N°',filiere:'Filière',semestre:'Semestre',ue_code:'Code EC',annee_academique:'Année',is_premium:'Premium',size_bytes:'Taille',category:'Catégorie',section:'Section',nom:'Nom',telephone:'Téléphone',centre:'Centre',qui:'Utilisateur',client:'Client',avancement:'Avancement',owner_name:'Porteur',dest:'Destinataire',body:'Message',principal:'Principal',passage:'Passage',etudiant:'Étudiant',duration:'Durée',etapes:'Étapes',prix:'Prix',par:'Par',formations:'Formations',specialite:'Spécialité',starts_at:'Début',ends_at:'Fin',epinglee:'Épinglée',description:'Description',niveaux:'Niveaux'};
const tbl=(r,c,act)=>`<div class="tw"><table><tr>${c.map(x=>`<th>${COLS[x]||x}</th>`).join('')}${act?'<th>Action</th>':''}</tr>${r.map(x=>`<tr>${c.map(k=>`<td>${esc(/_at$/.test(k)?(x[k]?dt(x[k]):''):x[k])}</td>`).join('')}${act?`<td>${act(x)}</td>`:''}</tr>`).join('')||'<tr><td>Aucune donnée.</td></tr>'}</table></div>`;
const planCard=p=>`<div class="card plan"><h3>${p.label}</h3><div class="price">${fmt(p.price)}</div><a class="btn" href="#/abonnement/${p.id}">Choisir cette formule</a></div>`;
const R={};

// ---------- Navigation ----------
function nav(){
  let L=[['accueil','Accueil']];
  if(admin)L.push(['admin','Tableau de bord'],['portfolio','Portfolio']);
  L.push(['cours','Cours'],['formations','Formations'],['groupes','Groupes'],['culture','Culture'],['services','Produits et services'],['etablissements','Établissements'],['projets','Projets'],['gestion','Agenda'],['live','Live'],['parametres','Paramètres'],['abonnement','Abonnement'],['candidature','Candidature'],['recherche','Rechercher'],['apropos','À propos'],['contact','Contact']);
  if(_rep||admin||profile?.statut==='enseignant')L.splice(4,0,['repetition','Cours de répétition']);
  if(profile?.statut==='enseignant'){L.push(['enseignant','Espace enseignant'],['postuler-enseignement','Postuler à une formation / répétition']);}
  if(admin)L.push(['inbox-enseignants','Inbox enseignants']);
  if(_prizes.length)L.push(['primes','Mes primes']);
  if(user&&(sub||admin)&&!isApp())L.push(['application','Télécharger l’application']);
  {const pi=L.findIndex(x=>x[0]==='projets');if(user&&!admin&&profile&&profile.statut!=='enseignant'&&pi>=0)L.splice(pi+1,0,['reseau','Assimilés'])}
  if(user&&(profile?.statut==='etablissement'||profile?.is_establishment_manager))L.push(['gestion-etablissement','Mon établissement']);
  if(user)L.push(['compte','Mon compte']);else L.push(['connexion','Se connecter'],['inscription','Créer un compte']);
  document.querySelectorAll('.adm-link').forEach(a=>a.hidden=!devAdmin());
  if(isPupil())L=L.filter(x=>x[0]!=='cours');
  if(profile?.statut==='etablissement'&&profile?.statut!=='enseignant')L=L.filter(x=>['accueil','etablissements','live','groupes','abonnement','apropos','contact','parametres','gestion-etablissement','compte','connexion'].includes(x[0]));
  const cur=(location.hash.slice(2)||'accueil').split('/')[0];
  const navIcons={accueil:'⌂',admin:'📊',portfolio:'🖼️',cours:'📚',formations:'🎓',culture:'🌍',services:'🛠️',etablissements:'🏫',projets:'🧩',gestion:'🗓️',live:'🔴',abonnement:'💳',candidature:'📝',recherche:'🔎',apropos:'ℹ️',contact:'✉️',parametres:'⚙️',repetition:'📖',enseignant:'👨‍🏫',primes:'🎁',application:'📲',groupes:'💬','gestion-etablissement':'🏫',reseau:'👥',compte:'👤',connexion:'🔐',inscription:'➕','postuler-enseignement':'🧑‍🏫','inbox-enseignants':'📥',cahier:'📑'};
  const link=([h,t])=>`<a href="#/${h}" class="${h===cur?'on':''}" data-nav-link><span aria-hidden="true" class="nav-link-icon">${navIcons[h]||'•'}</span><span class="nav-link-text">${t}</span></a>`;
  $('#nav').innerHTML=L.map(link).join('')+`<a href="#" data-notr onclick="setLang('${LANG==='en'?'fr':'en'}');return false"><span aria-hidden="true" class="nav-link-icon">🌐</span><span class="nav-link-text">${LANG==='en'?'Français':'English'}</span></a>`;
  drawMe();drawLvl();drawBell();
}
const closeMobileNav=()=>{
  const n=$('#nav'),b=$('#burger');
  if(n){n.classList.remove('open');n.style.position='';n.style.top='';n.style.left='';n.style.right='';n.style.bottom='';n.style.height='';n.style.maxHeight='';n.style.overflowY='';}
  if(b){b.setAttribute('aria-expanded','false');}
};
const openMobileNav=()=>{
  const n=$('#nav'),b=$('#burger');
  if(!n)return;
  n.classList.add('open');
  if(window.matchMedia('(max-width:820px)').matches){
    const bar=$('#page-history');
    const top=bar?Math.max(0,Math.round(bar.getBoundingClientRect().bottom)):Math.round(document.querySelector('header').getBoundingClientRect().bottom);
    Object.assign(n.style,{position:'fixed',top:top+'px',left:'0',right:'0',bottom:'0',height:'auto',maxHeight:'none',overflowY:'auto'});
  }
  if(b)b.setAttribute('aria-expanded','true');
};
$('#burger').setAttribute('aria-expanded','false');
$('#burger').onclick=()=>$('#nav').classList.contains('open')?closeMobileNav():openMobileNav();
// Fermer le panneau avant de suivre le lien choisi.
$('#nav').addEventListener('click',e=>{const a=e.target.closest('a[href^="#/"]');if(a)closeMobileNav()},true);
window.addEventListener('hashchange',closeMobileNav);
window.addEventListener('pageshow',closeMobileNav);
window.addEventListener('resize',()=>{if($('#nav')?.classList.contains('open')){closeMobileNav();openMobileNav()}});
function route(){
  if(!location.hash||location.hash==='#')history.replaceState(null,'',location.pathname+location.search+'#/'+EFX_PAGE);
  const[p,a]=(location.hash.slice(2)||'accueil').split('/');
  if(location.hash.startsWith('#/')&&p!==EFX_PAGE){efxLoader(R[p]?p:'accueil');location.assign(efxFile(R[p]?p:'accueil')+(R[p]?location.hash:'#/accueil'));return}
  $('#nav').classList.remove('open');nav();
  if(p==='cours'&&isPupil()){set('<div class="card narrow"><h2>Cours</h2><p>La page Cours est réservée aux étudiants. Retrouvez vos contenus dans <a href="#/culture">Culture</a>, <a href="#/services">Produits et services</a> et <a href="#/candidature">Candidature</a> (cours de répétition de votre classe).</p></div>');scrollTo(0,0);return}
  if(db&&!user&&!EFX_PUBLIC.has(p)){set('<div class="card narrow" style="text-align:center"><h2>Contenu réservé</h2><p>Inscrivez-vous ou connectez-vous pour accéder à cette rubrique.</p><div class="row" style="justify-content:center"><a class="btn" href="#/inscription">Créer mon compte</a><a class="btn alt" href="#/connexion">Se connecter</a></div></div>');scrollTo(0,0);return}
  (R[p]||R.accueil)(a);scrollTo(0,0);concoursUi();
}
const yrStart=y=>+String(y||'').slice(0,4);
const lvlDue=()=>!!(profile&&profile.niveau&&profile.niveau<5&&profile.level_year&&yrStart(profile.level_year)<yrStart(YEARS[0]));
const filsFor=n=>[...new Set([...CAT.filter(c=>Math.ceil(c[1]/2)===+n).flatMap(c=>c[0]),...(Number(n)>=3&&Number(n)<=5?['GSA']:[])])];
async function loadCatalog(force){
  if(!db||(_catOK&&!force))return;
  const rows=await q(db.from('catalog').select('*').order('semestre').order('ue').order('code'));
  _catOK=true;
  if(!rows.length){CAT=CAT0;ECS=mkECS();return}
  const g=new Map();
  rows.forEach(r=>{const k=r.filiere+'|'+r.semestre;if(!g.has(k))g.set(k,[[r.filiere],r.semestre,[]]);g.get(k)[2].push([r.ue,r.code,r.title,r.id])});
  CAT=[...g.values()].sort((a,b)=>a[1]-b[1]);ECS=mkECS();
}
function drawLvl(){
  const el=$('#lvl');if(!el)return;
  if(!user||!profile||profile.statut==='eleve'||!lvlDue()||location.hash.startsWith('#/compte')){el.innerHTML='';return}
  el.innerHTML=_lvlReq&&_lvlReq.status==='pending'
    ?'<div class="card">Votre demande de passage au niveau supérieur est en attente de validation.</div>'
    :`<div class="card"><b>L’année académique ${esc(profile.level_year)} est terminée.</b> Passez-vous au niveau ${profile.niveau+1} ? <a class="btn sm" href="#/compte">Faire ma demande</a></div>`;
}
const avUrl=p=>p&&db?db.storage.from('avatars').getPublicUrl(p).data.publicUrl:'';
function drawMe(){
  const m=$('#me');if(!m)return;
  if(!user){m.innerHTML='';return}
  const n=(profile?.full_name||user.email||'?').trim(),u=avUrl(profile?.avatar_path);
  m.innerHTML=(u?`<img src="${esc(u)}" alt="Photo de profil">`:`<b>${esc(n[0].toUpperCase())}</b>`)+`<span>${esc(n.split(' ')[0])}</span>`;
}
const shrink=(file,S=256)=>new Promise((ok_,ko)=>{const i=new Image(),u=URL.createObjectURL(file);
  i.onload=()=>{const m=Math.min(i.width,i.height),c=document.createElement('canvas');c.width=c.height=S;
    c.getContext('2d').drawImage(i,(i.width-m)/2,(i.height-m)/2,m,m,0,0,S,S);URL.revokeObjectURL(u);
    c.toBlob(b=>b?ok_(b):ko(new Error('Image illisible')),'image/jpeg',.85)};
  i.onerror=()=>ko(new Error('Image illisible'));i.src=u});
const avatarFile=form=>form.querySelector('[name=avatar-camera]')?.files?.[0]||form.querySelector('[name=avatar-gallery]')?.files?.[0]||null;
const loadProfile=async()=>{profile=(await db.from('profiles').select('*').eq('id',user.id).maybeSingle()).data};
async function saveAvatar(blob){
  const old=profile?.avatar_path,path=user.id+'/'+Date.now()+'.jpg';
  const u=await db.storage.from('avatars').upload(path,blob,{contentType:'image/jpeg'});if(u.error)throw u.error;
  const r=await db.from('profiles').update({avatar_path:path}).eq('id',user.id);if(r.error)throw r.error;
  if(old)await db.storage.from('avatars').remove([old]);
  await loadProfile();drawMe();
}
// Déconnexion automatique après 3 heures sans activité réelle de l'utilisateur.
const IDLE_LIMIT_MS=3*60*60*1000;
let _idleTimer=null,_idleUserId=null,_idleLast=0,_idleLastWrite=0,_idleSigningOut=false;
const idleKey=uid=>'efx_last_activity_'+uid;
function idleSchedule(){
  clearTimeout(_idleTimer);
  if(!user||!db||_idleSigningOut)return;
  const stored=(()=>{try{return Number(localStorage.getItem(idleKey(user.id)))||_idleLast}catch(e){return _idleLast}})();
  _idleLast=Math.max(_idleLast,stored||0);
  const remaining=IDLE_LIMIT_MS-(Date.now()-_idleLast);
  _idleTimer=setTimeout(idleCheck,Math.max(250,remaining));
}
async function idleCheck(){
  if(!user||!db||_idleSigningOut)return;
  const stored=(()=>{try{return Number(localStorage.getItem(idleKey(user.id)))||_idleLast}catch(e){return _idleLast}})();
  _idleLast=Math.max(_idleLast,stored||0);
  if(Date.now()-_idleLast<IDLE_LIMIT_MS){idleSchedule();return}
  _idleSigningOut=true;
  const expiredUser=user.id;
  try{
    const {error}=await db.auth.signOut({scope:'local'});
    if(error)throw error;
    try{localStorage.removeItem(idleKey(expiredUser))}catch(e){}
    toast('Déconnexion automatique après 3 heures d’inactivité. Reconnectez-vous pour continuer.',1,8000);
    location.hash='#/connexion';
  }catch(e){console.error('Déconnexion automatique impossible',e);_idleSigningOut=false;idleSchedule()}
}
function idleActivity(){
  if(!user||_idleSigningOut)return;
  _idleLast=Date.now();
  if(_idleLast-_idleLastWrite>5000){_idleLastWrite=_idleLast;try{localStorage.setItem(idleKey(user.id),String(_idleLast))}catch(e){}}
  idleSchedule();
}
function startIdleWatch(){
  clearTimeout(_idleTimer);
  if(!user){if(_idleUserId){try{localStorage.removeItem(idleKey(_idleUserId))}catch(e){}}_idleUserId=null;_idleLast=0;_idleSigningOut=false;return}
  if(_idleUserId!==user.id){_idleUserId=user.id;_idleLast=Date.now();_idleLastWrite=0;try{localStorage.setItem(idleKey(user.id),String(_idleLast))}catch(e){}}
  else if(!_idleLast){_idleLast=Date.now()}
  idleSchedule();
}
['pointerdown','keydown','touchstart','scroll','mousemove'].forEach(ev=>document.addEventListener(ev,idleActivity,{passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible')idleCheck()});
window.addEventListener('storage',e=>{if(user&&e.key===idleKey(user.id)){_idleLast=Math.max(_idleLast,Number(e.newValue)||0);idleSchedule()}});

async function setUser(u){
  user=u||null;startIdleWatch();admin=false;sub=null;profile=null;_rep=false;
  if(user){
    admin=!!(await db.from('admins').select('user_id').eq('user_id',user.id).maybeSingle()).data;
    if(admin)try{localStorage.setItem('efx_admin_dev','1')}catch(x){}
    if(!admin)try{localStorage.removeItem('efx_admin_dev')}catch(x){}
    _rep=(await q(db.from('applications').select('id').eq('user_id',user.id).eq('kind','repetition').eq('status','validated').limit(1))).length>0;
    sub=(await q(db.from('subscriptions').select('*').eq('user_id',user.id).gt('ends_at',new Date().toISOString()).order('ends_at',{ascending:false}).limit(1)))[0]||null;
    await loadProfile();
    if(profile?.statut==='etablissement'||profile?.is_establishment_manager||(()=>{try{return localStorage.getItem('efx_preferred_profile')==='etablissement'}catch(e){return false}})()){const own=(await q(db.from('establishments').select('id').eq('manager_id',user.id).limit(1)))[0];if(own&&location.hash==='#/accueil')location.hash='#/gestion-etablissement/'+own.id;else if(!own&&location.hash==='#/accueil')location.hash='#/creer-etablissement'}
    if(profile?.is_suspended&&!admin){_susp=true;toast('Votre compte est suspendu temporairement',1,8000);user=null;profile=null;sub=null;await db.auth.signOut();return}
    _lvlReq=(await q(db.from('level_requests').select('*').eq('user_id',user.id).order('id',{ascending:false}).limit(1)))[0]||null;
    try{const pk='efx_av_'+(user.email||'').toLowerCase(),d=localStorage.getItem(pk);
      if(d){localStorage.removeItem(pk);if(!profile?.avatar_path)await saveAvatar(await (await fetch(d)).blob())}}catch(x){console.error(x)}
  }
  await loadPrizes();
  startNotifs();
}
let _pageTrail=[],_pagePos=-1,_pageBackUsed=false,_pageTravel=false;
try{const t=JSON.parse(sessionStorage.getItem('efx_nav')||'null');if(t){_pageTrail=t.t||[];_pagePos=typeof t.p==='number'?t.p:-1;_pageBackUsed=!!t.b;_pageTravel=!!t.v}}catch(e){}
const saveNav=()=>{try{sessionStorage.setItem('efx_nav',JSON.stringify({t:_pageTrail.slice(-60),p:_pagePos,b:_pageBackUsed,v:_pageTravel}))}catch(e){}};
function pageNavDraw(){saveNav();const b=$('#page-back'),f=$('#page-forward');if(!b||!f)return;b.hidden=false;f.hidden=false;b.disabled=_pagePos<=0;f.disabled=!_pageBackUsed||_pagePos<0||_pagePos>=_pageTrail.length-1;b.setAttribute('aria-disabled',String(b.disabled));f.setAttribute('aria-disabled',String(f.disabled));}
$('#page-back')?.addEventListener('click',()=>{if(_pagePos>0){_pageBackUsed=true;_pagePos--;_pageTravel=true;saveNav();location.hash=_pageTrail[_pagePos];pageNavDraw()}});
$('#page-forward')?.addEventListener('click',()=>{if(_pageBackUsed&&_pagePos<_pageTrail.length-1){_pagePos++;_pageTravel=true;if(_pagePos===_pageTrail.length-1)_pageBackUsed=false;saveNav();location.hash=_pageTrail[_pagePos];pageNavDraw();if(_pagePos===_pageTrail.length-1)_pageBackUsed=false}});
function rememberPage(){const h=location.hash||'#/accueil';if(_pageTravel){_pageTravel=false}else if(_pageTrail[_pagePos]!==h){_pageTrail=_pageTrail.slice(0,_pagePos+1);_pageTrail.push(h);_pagePos=_pageTrail.length-1;_pageBackUsed=false}pageNavDraw()}
window.addEventListener('hashchange',()=>{rememberPage();route()});
rememberPage();


// ---------- Pages publiques ----------
const ROM=['','I','II','III','IV','V','VI','VII','VIII','IX','X'];
const car=d=>{const c=$('#car');c.scrollBy({left:d*c.clientWidth,behavior:'smooth'})};
let _ci=null,_home={};
const pub=p=>db.storage.from('site').getPublicUrl(p).data.publicUrl;
const safe=l=>/^(https?:\/\/|#\/|mailto:)/.test(l||'')?l:'';
async function upVideo(file){
  if(file.size>50*1024*1024)throw new Error('Vidéo trop lourde (50 Mo maximum) : utilisez plutôt un lien YouTube');
  const p='v/'+user.id+'/'+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_'),u=await db.storage.from('videos').upload(p,file,{contentType:file.type||'video/mp4'});
  if(u.error)throw u.error;return p;
}
const pubV=p=>db.storage.from('videos').getPublicUrl(p).data.publicUrl;
const vidOf=x=>x.video_path?`<video controls playsinline preload="metadata" src="${esc(pubV(x.video_path))}" style="width:100%;border-radius:8px;margin-bottom:.6rem"></video>`:x.video_url?mediaEmbed(x.video_url):'';
const slide=x=>{const vid=vidOf(x),im=x.image_path?`<img src="${esc(pub(x.image_path))}" alt="${esc(x.caption||'')}">`:'';return `<div class="sl${vid?' vs':''}">${vid||(safe(x.link)?`<a href="${esc(safe(x.link))}">${im}</a>`:im)}${x.caption?`<p>${esc(x.caption)}</p>`:''}</div>`};
function mediaEmbed(u){u=String(u||'');const m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/);
  if(m)return `<button type="button" class="yt-launch" data-youtube="${m[1]}" aria-label="Lire la vidéo"><img src="https://img.youtube.com/vi/${m[1]}/hqdefault.jpg" alt="Miniature vidéo"><span>▶ Lire la vidéo</span></button>`;
  if(/^https?:/.test(u)&&/\.(mp4|webm|ogg)(\?|$)/i.test(u))return `<video controls preload="none" src="${esc(u)}" style="width:100%;border-radius:8px"></video>`;
  return /^https?:/.test(u)?`<a class="btn sm alt" href="${esc(u)}" target="_blank" rel="noopener">Voir la vidéo</a>`:''}
const annCard=x=>`<div class="card an">${x.image_path?`<img src="${esc(pub(x.image_path))}" alt="">`:''}${vidOf(x)}<span class="tag">${x.is_pinned?'épinglée · ':''}${dt(x.created_at)}</span><h3>${esc(x.title)}</h3><p>${esc((x.body||'').slice(0,160))}${(x.body||'').length>160?'…':''}</p><a class="btn sm" href="#/annonce/${x.id}">Voir plus</a></div>`;
const fit=(file,M=1280)=>new Promise((ok_,ko)=>{const i=new Image(),u=URL.createObjectURL(file);
  i.onload=()=>{const k=Math.min(1,M/Math.max(i.width,i.height)),c=document.createElement('canvas'),g=c.getContext('2d');c.width=Math.round(i.width*k);c.height=Math.round(i.height*k);
    g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);
    c.toBlob(b=>b?ok_(b):ko(new Error('Image illisible')),'image/jpeg',.82)};
  i.onerror=()=>ko(new Error('Image illisible'));i.src=u});
async function upImg(file,folder){const b=await fit(file),p=folder==='etab'?'etab/'+user.id+'/'+Date.now()+'.jpg':folder+'/'+Date.now()+'.jpg';const u=await db.storage.from('site').upload(p,b,{contentType:'image/jpeg'});if(u.error)throw u.error;return p}
R.accueil=async()=>{if(!user&&(()=>{try{return sessionStorage.getItem('efx_entry_profile')==='visitor'}catch(e){return false}})())return set('<div class="card narrow" style="text-align:center;padding:2rem"><h1>Bienvenue sur EFX STUDYPLACE</h1><p>Vous visitez le portail sans compte. Les cours, formations, agendas, groupes et autres contenus sont réservés aux utilisateurs inscrits et connectés.</p><div class="row" style="justify-content:center"><a class="btn" href="#/inscription">Créer mon compte</a><a class="btn alt" href="#/connexion">Se connecter</a></div></div>');set(`<div class="cw"><div class="car" id="car"><div class="sl"><img src="MyLogo.jpg" alt="Logo EFX STUDYPLACE" onerror="this.parentNode.remove()"></div><div class="sl"><img src="visite2.png" alt="Carte de visite EFX SCREEN" onerror="this.parentNode.remove()"></div><div class="sl"><img src="visite1.png" alt="Carte de visite EFX SCREEN" onerror="this.parentNode.remove()"></div></div><button class="cb l" onclick="car(-1)" aria-label="Image précédente">❮</button><button class="cb r" onclick="car(1)" aria-label="Image suivante">❯</button></div>
<div id="ann"></div>
<form class="row" onsubmit="event.preventDefault();location.hash='#/recherche/'+encodeURIComponent(this.q.value)"><input name="q" type="search" placeholder="Rechercher un cours, une année, un document…" required aria-label="Rechercher"><button class="btn">Rechercher</button></form>
<section class="hero"><h1>Construire son avenir</h1><p>EFX STUDYPLACE est une plateforme numérique de révision, d’études et d’approfondissement. Elle vise la remise à niveau de tous les étudiants : documents, images, audios et vidéos pour comprendre et assimiler les cours manqués ou mal compris.</p><a class="btn" href="#/cours">Parcourir les cours</a> <a class="btn alt" href="#/abonnement">Voir les abonnements</a></section>
<div class="grid sep"><div class="card"><h3>Vous avez déjà un compte ?</h3><p>Retrouvez vos cours et votre abonnement.</p><a class="btn" href="#/connexion">Se connecter</a></div><div class="card"><h3>Nouveau sur la plateforme ?</h3><p>Créez un compte en une minute. En vous inscrivant, vous acceptez nos <a href="#/confidentialite">conditions d’utilisation et notre politique de confidentialité</a>.</p><a class="btn" href="#/inscription">S’inscrire</a></div><div class="card" id="hc"><h3>Concours et répétitions</h3><p id="hcp">Postulez à l’ESTLC ou inscrivez-vous aux cours de répétition.</p><a class="btn" href="#/candidature">Déposer ma candidature</a></div></div>
<h2 class="sep">Nous trouver</h2><div class="card"><p><b>Adresse :</b> Ambam, Ebolowa, Sud-Cameroun · B.P. 01 Ambam<br><b>E-mail :</b> <a href="mailto:${CFG.mail}">${CFG.mail}</a><br><b>Téléphone :</b> (+237) 689054370 / 678166542 / 693020377</p><a class="btn alt sm" href="#/contact">Nous écrire</a></div>`);
  if(!db)return;
  const[sl,an]=await Promise.all([q(db.from('slides').select('*').eq('is_active',true).order('sort_order').order('id')),q(db.from('announcements').select('*').eq('is_active',true).order('is_pinned',{ascending:false}).order('created_at',{ascending:false}).limit(8))]);
  if(!$('#car'))return;
  if(sl.length)$('#car').innerHTML=sl.map(slide).join('');
  const live=an.filter(x=>!x.ends_at||new Date(x.ends_at)>new Date());
  if(live.length)$('#ann').innerHTML=`<h2>Annonces</h2><div class="grid">${live.map(annCard).join('')}</div>`;
  clearInterval(_ci);
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)_ci=setInterval(()=>{const c=$('#car');if(!c){clearInterval(_ci);return}{const cur=c.children[Math.round(c.scrollLeft/c.clientWidth)];if(cur&&cur.classList.contains('vs'))return;c.scrollLeft+c.clientWidth>=c.scrollWidth-5?c.scrollTo({left:0,behavior:'smooth'}):car(1)}},5000);
};

function catHtml(f,n){
  return CAT.filter(([fs,s])=>Math.ceil(s/2)===n&&fs.includes(f)).map(([fs,s,rows])=>{
    const g=[];rows.forEach(r=>{const l=g[g.length-1];l&&l[0]===r[0]?l[1].push(r):g.push([r[0],[r]])});
    return `<h3>Semestre ${ROM[s]}</h3><div class="tw"><table><tr><th>UE</th><th>EC</th><th>Intitulé</th><th>PDF</th></tr>${g.map(([ue,rs])=>rs.map((r,i)=>{const m=_idx[_yr+'|EC'+f+r[1]];return `<tr>${i?'':`<td rowspan="${rs.length}">${ue}</td>`}<td>EC${f}${r[1]}</td>${m?`<td>${esc(r[2])} <span class="tag">${m.is_premium?'abonnés':'gratuit'}</span></td><td><button class="btn sm" onclick="openFile(${m.id})">Ouvrir</button> ${dlBtn(m)}</td>`:`<td>${esc(r[2])}</td><td class="small">Bientôt disponible</td>`}</tr>`}).join('')).join('')}</table></div>`}).join('')||'<p>Aucun cours pour cette sélection.</p>';
}
R.cours=async(tab='pdf')=>{
  const K={pdf:'Cours PDF',doc:'Documents',audio:'Audios',video:'Vidéos',image:'Images'};
  const inTab=c=>(c.section||'cours')==='cours'&&canSee(c)&&(!c.annee_academique||c.annee_academique===_yr)&&!ECS.has(c.ue_code)&&(tab==='doc'?['word','excel','powerpoint','autre'].includes(c.kind):c.kind===tab);
  if(!K[tab])tab='pdf';
  await loadCatalog();
  _c=db?await q(db.from('contents').select('*').order('created_at',{ascending:false})):[];
  _idx={};_c.forEach(c=>{if(ECS.has(c.ue_code)&&c.annee_academique)_idx[c.annee_academique+'|'+c.ue_code]=c});
  const tabs=`<div class="tabs">${Object.entries(K).map(([k,t])=>`<a class="btn sm ${k===tab?'':'alt'}" href="#/cours/${k}">${t}</a>`).join('')}</div>`;
  const cards=()=>{$('#list').innerHTML=_c.filter(inTab).map(contentCard).join('')||`<p>Aucun contenu de ce type pour le moment.${db?'':' La connexion à la base de données n’est pas configurée.'}</p>`};
  if(tab!=='pdf'){set(`<h2>${K[tab]}</h2>${tabs}<div class="row">${ysel()}</div><div id="list" class="grid"></div>`);$('#cy').onchange=()=>{_yr=$('#cy').value;cards()};return cards()}
  set(`<h2>Cours PDF</h2>${tabs}<p class="small">Choisissez l’année académique, le niveau et la filière : les cours affichés correspondent à l’année choisie. Les contenus premium (fichiers ajoutés depuis le tableau de bord) demandent un <a href="#/abonnement">abonnement actif</a>.</p>
  <div class="row">${ysel()}<label>Niveau<select id="cn">${[1,2,3,4,5].map(n=>`<option value="${n}">Niveau ${n}</option>`).join('')}</select></label><label>Filière<select id="cf"></select></label></div><div id="cat"></div><h3 class="sep">Documents ajoutés par l’administrateur</h3><div id="list" class="grid"></div>`);
  const fill=()=>{const n=+$('#cn').value;$('#cf').innerHTML=[...new Set(CAT.filter(c=>Math.ceil(c[1]/2)===n).flatMap(c=>c[0]))].map(f=>`<option>${f}</option>`).join('')};
  const draw=()=>{$('#cat').innerHTML=catHtml($('#cf').value,+$('#cn').value)};
  $('#cn').onchange=()=>{fill();draw()};$('#cf').onchange=draw;$('#cy').onchange=()=>{_yr=$('#cy').value;draw();cards()};if(_sel)$('#cn').value=_sel.n;fill();if(_sel){$('#cf').value=_sel.f;_sel=null}draw();cards();
};
async function getUrl(id,dl){
  const c=_c.find(x=>x.id===id);let u=c.file_path;
  if(/^https?:/.test(u))return u;
  if(c.is_premium&&c.section!=='repetition'&&!sub&&!admin){toast('Un abonnement actif est requis pour ce document',1);location.hash=user?'#/abonnement':'#/connexion';return null}
  const nm=String(c.title).replace(/[^\p{L}\p{N}\- ]+/gu,'').trim()+'.'+(u.split('.').pop()||'pdf');
  const r=await db.storage.from('cours').createSignedUrl(u,3600,dl?{download:nm}:undefined);
  if(r.error){toast('Accès refusé : abonnement requis',1);return null}
  return r.data.signedUrl;
}
async function openFile(id){const c=_c.find(x=>x.id===id);let u=await getUrl(id,false);if(!u)return;const m=(c.mime_type||'').toLowerCase(),ext=String(c.file_path||'').split('?')[0].split('.').pop().toLowerCase();if(m.startsWith('image/')||['jpg','jpeg','png','webp','gif','svg'].includes(ext))return openMedia(u,'image',c.title);if(m.startsWith('video/')||['mp4','webm','ogg','mov'].includes(ext))return openMedia(u,'video',c.title);if(m.startsWith('audio/')||['mp3','wav','m4a','aac','flac'].includes(ext))return openMedia(u,'audio',c.title);if(m==='application/pdf'||ext==='pdf')return openMedia(u,'pdf',c.title);window.open(u,'_blank','noopener')}
async function dlFile(id){const c=_c.find(x=>x.id===id);if(!canDl(c)){toast('Le téléchargement est réservé aux cours de votre niveau et de votre filière',1);return}const u=await getUrl(id,true);if(u){const a=document.createElement('a');a.href=u;a.download='';a.rel='noopener';document.body.appendChild(a);a.click();a.remove()}}
const contentCard=c=>`<div class="card"><span class="tag">${esc([c.category||c.kind,c.is_premium?'abonnés':'gratuit'].join(' · '))}</span><h3>${esc(c.title)}</h3><p class="small">${esc([c.annee_academique,c.filiere,c.niveau&&'Niveau '+c.niveau,c.semestre,c.ue_code].filter(Boolean).join(' · '))}</p><p>${esc(c.description)}</p><button class="btn sm" onclick="openFile(${c.id})">Ouvrir</button> ${dlBtn(c)}</div>`;

let _svKeys=[];
async function svcAll(){
  const g={};SV.forEach(([k,v])=>g[k]=v.map(t=>({title:t})));const top=[];
  if(db)(await q(db.from('services').select('*').order('id'))).forEach(x=>{(x.category===OFFRES?top:(g[x.category]??=[])).push(x)});
  return top.length?{[OFFRES]:top,...g}:g;
}
const svcOpts=g=>Object.entries(g).map(([k,v])=>`<optgroup label="${esc(k)}"><option value="${esc(k)}|">${esc(k)} (toute la catégorie)</option>${v.map(x=>`<option value="${esc(k)}|${esc(x.title)}">${esc(x.title.slice(0,70))}</option>`).join('')}</optgroup>`).join('');
function startOrder(cid,ki){
  if(!db)return toast('Commande indisponible : la base de données n’est pas connectée',1);
  const c=cid?_c.find(x=>x.id===cid):null,key=c?c.service_key||'':(_svKeys[ki]||''),title=c?c.title:(key.split('|')[1]||key.split('|')[0]);
  $('#ord').innerHTML=`<form id="of" class="card" style="border:2px solid var(--gold)"><h3>Commander : ${esc(title)}</h3>${c?.price?`<p>Prix indicatif : <b>${fmt(c.price)}</b></p>`:''}<div class="fields"><label>Nom<input name="name" value="${esc(profile?.full_name||'')}" required></label><label>Téléphone<input name="phone" type="tel" value="${esc(profile?.phone||'')}" required></label><label>E-mail (facultatif)<input name="email" type="email" value="${esc(user?.email&&!/eleves\./.test(user.email)?user.email:'')}"></label><label>Quantité<input name="quantity" type="number" min="1" value="1" required></label></div><label>Précisions sur votre commande<textarea name="details" rows="3"></textarea></label><button class="btn">Envoyer la commande</button> <button type="button" class="btn alt" onclick="$('#ord').innerHTML=''">Annuler</button></form>`;
  $('#ord').scrollIntoView({behavior:'smooth'});
  $('#of').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),qt=Math.max(1,+v.quantity||1);
    const{error}=await db.from('orders').insert({user_id:user?.id??null,content_id:c?c.id:null,service_key:key||null,title,name:v.name.trim(),phone:v.phone.trim(),email:v.email||null,quantity:qt,details:v.details||null});
    if(error)return toast(error.message,1);
    toast('Commande envoyée');$('#ord').innerHTML='';waBanner('Bonjour, je souhaite commander : '+title+' (quantité '+qt+'). Nom : '+v.name+', tél : '+v.phone+'.')};
}
R.services=async a=>{
  _svKeys=[];await loadAll();
  const g=await svcAll(),cats=Object.keys(g),sel=a?decodeURIComponent(a):'';
  const sc=_c.filter(c=>c.section==='service'&&canSee(c));
  const card=c=>contentCard(c).replace(/<\/div>$/,c.orderable===false?'</div>':` <a class="btn sm alt" href="#/produit/${c.id}">Voir la page</a> <button class="btn sm" onclick="startOrder(${c.id})">Commander${c.price?' · '+fmt(c.price):''}</button></div>`);
  set(`<h2>Produits et services</h2><p>EFX STUDYPLACE vous offre de nombreux services dans les domaines de l’éducation, du numérique, du social, du religieux et de la technologie. Choisissez une catégorie.</p><div class="tabs">${cats.map(k=>`<a class="btn sm ${k===sel?'':'alt'}" href="#/services/${encodeURIComponent(k)}">${esc(k)}</a>`).join('')}</div><div id="ord"></div>`
   +(sel&&g[sel]?`<h3>${esc(sel)}</h3>${sc.some(c=>c.service_key===sel+'|')?`<div class="grid">${sc.filter(c=>c.service_key===sel+'|').map(card).join('')}</div>`:''}${g[sel].map(x=>{const k=sel+'|'+x.title,mine=sc.filter(c=>c.service_key===k);return `<div class="card"><h3>${esc(x.title)}</h3>${x.description?`<p>${esc(x.description)}</p>`:''}<a class="btn sm" href="#/service/${encodeURIComponent(k)}">Voir la page</a> <button class="btn sm alt" onclick="startOrder(0,${_svKeys.push(k)-1})">Commander ce service</button>${mine.length?`<div class="grid" style="margin-top:.8rem">${mine.map(card).join('')}</div>`:''}</div>`}).join('')}`:'')
   +'<p><b>Nos services sont disponibles en ligne et en présentiel, 24 h sur 24 et 7 jours sur 7.</b></p>');
};
const OFFRES='Offres du moment';

R.abonnement=sel=>{
  if(need())return;
  if(!user)return set(`<h2>Abonnement</h2><h3>Formules étudiants</h3><div class="grid">${PLANS.map(planCard).join('')}</div><h3 class="sep">Formules élèves</h3><div class="grid">${PLANS_ELEVE.map(planCard).join('')}</div><div class="card narrow sep"><p>Connectez-vous ou créez un compte pour vous abonner.</p><a class="btn" href="#/connexion">Se connecter</a> <a class="btn alt" href="#/inscription">Créer un compte</a></div>`);
  set(`<h2>Abonnement</h2>${bestRate()?`<p class="ok">Prime active : ${bestRate()} % de réduction sur votre prochain abonnement.</p>`:''}${sub?`<p class="ok">Abonnement actif jusqu’au ${dt(sub.ends_at)}. Un nouveau paiement prolonge cette date.</p>`:''}
  <form id="pf" class="card narrow"><label>Formule<select name="plan">${myPlans().map(p=>`<option value="${p.id}" ${p.id===sel?'selected':''}>${p.label} : ${fmt(pr(p))}</option>`).join('')}</select></label>
  <label>Moyen de paiement<select name="meth">${payOpts()}</select></label>
  <p id="ins" class="card"></p>
  <label>Référence de la transaction (reçue par SMS)<input name="tx_ref" required minlength="4"></label>
  <button class="btn">J’ai effectué le paiement</button></form>`);
  const f=$('#pf'),upd=()=>{const p=ALLPLANS.find(x=>x.id===f.plan.value),n=payM(f.meth.value).number;
    $('#ins').innerHTML=`Envoyez <b>${fmt(pr(p))}</b> au <b>${n}</b> (${payM(f.meth.value).label}), puis saisissez la référence ci-dessous. L’administrateur vérifie le paiement et active votre accès.`};
  f.onchange=upd;upd();
  f.onsubmit=async e=>{e.preventDefault();const p=ALLPLANS.find(x=>x.id===f.plan.value);
    const{error}=await db.from('payments').insert({user_id:user.id,plan_id:p.id,amount:pr(p),method:f.meth.value,tx_ref:f.tx_ref.value.trim()});
    if(error)return toast(error.code==='23505'?'Cette référence a déjà été utilisée':error.message,1);
    toast('Paiement enregistré, en attente de validation');location.hash='#/compte'};
};

const fl=(n,l,t,r=1)=>`<label>${l}${Array.isArray(t)?`<select name="${n}" ${r?'required':''}><option value="">Choisir</option>${t.map(o=>`<option>${o}</option>`).join('')}</select>`:t==='area'?`<textarea name="${n}" rows="3"></textarea>`:`<input name="${n}" type="${t||'text'}" ${r?'required':''}>`}</label>`;
const YRS=Array.from({length:15},(_,i)=>2026-i);
const PIECES=['Une photocopie certifiée de l’acte de naissance datant de moins de trois (03) mois','Une photocopie certifiée du diplôme ou de l’attestation de réussite du Baccalauréat ou du GCE A/L (première année), ou du diplôme ou de l’attestation de licence (classique, professionnelle ou technologique), BTS, HND, DUT, DEUG ou d’un diplôme équivalent','Un certificat médical délivré par un médecin fonctionnaire, datant de moins de trois (03) mois, certifiant que le candidat est apte à poursuivre des études supérieures','Quatre (04) photos 4x4 du candidat','Le reçu de versement bancaire : 20 000 FCFA pour la 1re année et 25 000 FCFA pour la 3e année (droits d’inscription au concours de l’ESTLC, Université d’Ebolowa), à verser au compte CCA Cameroun n° 10039-10012-00272768601-40, dans les agences du Cameroun','Une enveloppe A4 timbrée au tarif réglementaire, portant l’adresse exacte du candidat'];
async function sendApp(kind,form,meta){
  const fd=new FormData(form),data={},files=[];
  for(const k of new Set(fd.keys())){if(k==='pay_method'||k==='pay_ref'||k==='rp')continue;const v=fd.getAll(k);if(v[0] instanceof File){if(v[0].size)files.push([k,v[0]]);continue}data[k]=v.length>1?v.join(' ; '):v[0]}
  if(meta&&meta.labels)data._labels=meta.labels;
  for(const[k,f]of files){const p='candidatures/'+user.id+'/'+Date.now()+'-'+f.name.replace(/[^\w.-]/g,'_');const u=await db.storage.from('docs').upload(p,f);if(u.error)throw u.error;data[k+'_file']=p}
  const r=await db.from('applications').insert({kind,data,user_id:user.id,form_id:meta?meta.form_id:null,form_title:meta?meta.form_title:null}).select('id').single();
  if(r.error)throw r.error;
  const m=fd.get('pay_method'),ref=fd.get('pay_ref');
  if(m&&ref){const p=await db.rpc('pay_application',{p_app:r.data.id,p_method:m,p_ref:String(ref).trim(),p_plan:fd.get('rp')?+fd.get('rp'):null});if(p.error)throw new Error('Candidature enregistrée, mais le paiement a été refusé : '+p.error.message+' (écrivez-nous à '+CFG.mail+')')}
  fetch('https://formsubmit.co/ajax/'+CFG.mail,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'EFX STUDYPLACE : nouvelle candidature ('+(meta&&meta.form_title?meta.form_title:kind)+')',candidat:profile?.full_name||'',email:user.email,date_et_heure:new Date().toLocaleString('fr-FR'),numero:r.data.id,paiement:m?(m+' / '+ref):'aucun'})}).catch(()=>{});
  return r.data.id;
}
R.candidature=async(tab='concours')=>{
  if(need())return;if(!user)return loginCard('Candidature');
  const cOn=await concoursOn();if(!cOn&&tab==='concours')tab='repetition';
  const FM=await q(db.from('forms').select('*').eq('is_active',true).order('id'));
  const fee=+((await q(db.from('settings').select('*').eq('key','fee_repetition')))[0]?.value||0);
  _rp=(await q(db.from('repetition_plans').select('*').eq('is_active',true).order('price'))).filter(planMatches);
  const cur=FM.find(f=>'f'+f.id===tab),conc=!cur&&tab!=='repetition';
  const tabs=`<div class="tabs">${cOn?`<a class="btn sm ${conc?'':'alt'}" href="#/candidature/concours">Concours ESTLC</a>`:''}<a class="btn sm ${tab==='repetition'?'':'alt'}" href="#/candidature/repetition">Cours de répétition</a>${FM.map(f=>`<a class="btn sm ${cur&&cur.id===f.id?'':'alt'}" href="#/candidature/f${f.id}">${esc(f.title)}</a>`).join('')}</div>`;
  const payBox=amt=>amt>0?`<fieldset><legend>Paiement</legend><p>Montant à payer : <b>${fmt(amt)}</b>. Envoyez-le par l’un de ces moyens : ${payList().map(m=>m.label+' au <b>'+m.number+'</b>').join(' ou ')}, puis saisissez la référence reçue par SMS. Votre dossier est validé après vérification du paiement.</p><div class="fields"><label>Moyen de paiement<select name="pay_method" required>${payOpts()}</select></label><label>Référence de la transaction<input name="pay_ref" required minlength="4"></label></div></fieldset>`:'';
  window._payBox=payBox;
  const repPayHtml=fee=>_rp.length?`<fieldset><legend>Formule de cours de répétition</legend><label>Choisissez votre formule<select name="rp" id="rps" required>${_rp.map(p=>`<option value="${p.id}" data-price="${p.price}">${esc(p.label)} : ${fmt(p.price)}</option>`).join('')}</select></label></fieldset><div id="rpbox">${payBox(_rp[0].price)}</div>`:payBox(fee);
  const fieldHtml=x=>x.type==='select'?fl(x.name,esc(x.label),(x.options||[]).map(esc),x.required?1:0):x.type==='textarea'?fl(x.name,esc(x.label),'area',x.required?1:0):(x.type==='file'||x.type==='photo')?`<label>${esc(x.label)}<input type="file" name="${x.type==='photo'?'portrait':esc(x.name)}" accept="${x.type==='photo'?'image/*':'image/*,.pdf,.doc,.docx'}" ${x.required?'required':''}></label>`:fl(x.name,esc(x.label),x.type||'text',x.required?1:0);
  const cfHtml=f=>`<h2>${esc(f.title)}</h2>${tabs}<p style="white-space:pre-line">${esc(f.description||'')}</p><form id="cf"><fieldset><legend>Informations</legend><div class="fields">${(f.fields||[]).map(fieldHtml).join('')}</div></fieldset>${payBox(f.payment_amount)}<button class="btn">Envoyer</button></form>`;
  const parents=r=>fl('pere','Nom du père ou tuteur','text',r)+fl('tel_pere','Téléphone du père ou tuteur','tel',r)+fl('mere','Nom de la mère ou tutrice','text',r)+fl('tel_mere','Téléphone de la mère ou tutrice','tel',r);
  set(cur?cfHtml(cur):conc?`<h2>Postulez pour une formation de qualité à l’ESTLC</h2>${tabs}<p>École supérieure de transport, de logistique et de commerce (ESTLC) de l’Université d’Ebolowa, à Ambam. Remplissez le formulaire avec soin, puis consultez les <a href="#/modalites">modalités</a>.</p>
  <form id="cf"><fieldset><legend>1. Informations personnelles</legend><div class="fields">${fl('nom','Nom')}${fl('prenom','Prénom')}${fl('sexe','Sexe',['Masculin','Féminin'])}${fl('date_naissance','Date de naissance','date')}${fl('lieu_naissance','Lieu de naissance')}${fl('telephone','Numéro de téléphone','tel')}${fl('cni','Numéro de CNI ou passeport')}${fl('delivrance','Date de délivrance','date',0)}${fl('residence','Lieu de résidence')}<label>Photo de portrait<input type="file" name="portrait" accept="image/*" required></label>${fl('email','E-mail','email')}${fl('situation','Statut matrimonial',['Célibataire','En couple','Marié(e)'])}${fl('langue','Première langue',['Français','Anglais'])}<label>Nationalité<select name="nationalite" id="nat" required><option value="">Choisir</option>${PAYS.map(p=>`<option>${p}</option>`).join('')}</select></label></div><div class="fields" id="geo"></div><div class="fields">${fl('handicap','Avez-vous un handicap ?',['Non','Oui'])}${fl('handicap_desc','Description du handicap','text',0)}</div></fieldset>
  <fieldset><legend>2. Informations académiques</legend><div class="fields">${fl('filiere','Filière d’admission',['TTL','GLTCO','AMA','GSI','TCT','GDT','GCIM','MFT','MLS'])}${fl('diplome','Diplôme',['Baccalauréat','GCE A/L','Licence','BTS','HND','DUT','DEUG','Autre diplôme équivalent'])}${fl('serie','Série ou spécialité','text')}${fl('annee','Année d’obtention du diplôme',YRS)}${fl('mention','Mention',['Passable','Assez bien','Bien','Très bien','Excellent','Parfait'])}${fl('etablissement','Établissement d’obtention')}${fl('pays_diplome','Pays d’obtention',PAYS)}</div></fieldset>
  <fieldset><legend>3. Informations liées au concours</legend><div class="fields">${fl('centre_examen','Centre d’examen',['Ambam','Bafoussam','Bafia','Bertoua','Douala','Ebolowa','Garoua','Buea','Yaoundé'])}${fl('centre_depot','Centre de dépôt',['Scolarité Ambam','DRES Ouest','DRES Est','DRES Littoral','DRES Sud','DRES Nord','DRES Centre','DDES Fako','DDES Bafia'])}${fl('site','Site de formation',['ESTLC (École supérieure de transport, de logistique et de commerce)','ISLAPE (Institut supérieur La Perle)'])}</div></fieldset>
  <fieldset><legend>4. Informations complémentaires</legend><div class="fields">${parents(1)}</div></fieldset>
  <fieldset><legend>5. Pièces justificatives fournies</legend>${PIECES.map(p=>`<label class="chk"><input type="checkbox" name="documents" value="${esc(p.slice(0,40))}"><span>${p}</span></label>`).join('')}</fieldset>
  <button class="btn">Envoyer ma candidature</button></form>`
  :`<h2>Cours de répétition et remise à niveau</h2>${tabs}<p>Cours à domicile ou non, par l’équipe EFX STUDYPLACE, à des coûts très abordables. Remplissez le formulaire avec soin et joignez les documents demandés.</p>
  <form id="cf"><fieldset><legend>Vos informations</legend><div class="fields">${fl('nom','Nom')}${fl('prenom','Prénom')}${fl('sexe','Sexe',['Masculin','Féminin'])}${fl('date_naissance','Date de naissance','date')}${fl('lieu_naissance','Lieu de naissance')}${fl('telephone','Numéro de téléphone','tel')}${fl('cni','Numéro de CNI ou passeport')}${fl('adresse','Adresse')}${fl('email','E-mail','email')}${fl('langue','Première langue',['Français','Anglais'])}${parents(0)}</div>${fl('matieres','Matières ou niveau à renforcer','area',0)}</fieldset>
  <fieldset><legend>Documents</legend><div class="fields"><label>Image lisible de votre CNI<input type="file" name="cni" accept="image/*,.pdf" required></label><label>Photo claire de votre portrait<input type="file" name="portrait" accept="image/*" required></label></div></fieldset>${repPayHtml(fee)}<button class="btn">Envoyer ma demande</button></form>`);
  const geo=()=>{const cm=$('#nat').value==='Cameroun';$('#geo').innerHTML=cm?`<label>Région<select name="region" id="rg" required><option value="">Choisir</option>${Object.keys(CAM).map(r=>`<option>${r}</option>`).join('')}</select></label><label>Département<select name="departement" id="dp" required><option value="">Choisir d’abord une région</option></select></label>`:'<label>Région ou province<input name="region"></label><label>Département ou préfecture<input name="departement"></label>';
    if(cm)$('#rg').onchange=()=>{$('#dp').innerHTML='<option value="">Choisir</option>'+(CAM[$('#rg').value]||[]).map(d=>`<option>${d}</option>`).join('')}};
  if(conc){$('#nat').onchange=geo;geo()}
  $('#cf').onsubmit=async e=>{e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;
    try{await sendApp(conc?'concours':cur?'formation':'repetition',e.target,cur?{form_id:cur.id,form_title:cur.title,labels:Object.fromEntries((cur.fields||[]).map(x=>[x.type==='photo'?'portrait':x.name,x.label]))}:null);
      toast('Envoyé avec succès. Retrouvez votre dossier dans « Mon compte ».');waBanner('Bonjour, je viens de déposer une candidature sur EFX STUDYPLACE ('+(profile?.full_name||user?.email||'')+').');location.hash='#/compte'}catch(x){toast(x.message||'Envoi impossible, réessayez ou écrivez-nous par e-mail',1)}b.disabled=false};
};

R.modalites=()=>set(`<h2>Modalités d’accès aux produits et services EFX</h2>
<div class="card"><h3>Accéder aux cours premium</h3><ol><li>Créez votre compte puis connectez-vous.</li><li>Choisissez une formule d’abonnement.</li><li>Envoyez le montant par MTN Mobile Money (${CFG.mtn}) ou Orange Money (${CFG.om}).</li><li>Saisissez la référence reçue par SMS sur la page Abonnement.</li><li>L’administrateur vérifie le paiement et active votre accès jusqu’à la date de fin de la formule.</li></ol></div>
<div class="tw"><table><tr><th>Formule</th><th>Durée</th><th>Prix</th></tr>${ALLPLANS.map((p,i)=>`<tr><td>${AUDL(p)} · ${p.label}</td><td>${p.months||[1,3,6,12][i%4]} mois</td><td>${fmt(p.price)}</td></tr>`).join('')}</table></div>
<div id="mc" class="card" style="margin-top:1rem"><h3>Concours de l’ESTLC</h3><p>Remplissez le <a href="#/candidature/concours">formulaire de candidature</a>, versez les droits d’inscription (20 000 FCFA en 1re année, 25 000 FCFA en 3e année) puis déposez votre dossier physique au centre de dépôt choisi. La liste des pièces à fournir figure à la fin du formulaire.</p></div>
<div class="card"><h3>Cours de répétition</h3><p>Remplissez le <a href="#/candidature/repetition">formulaire de demande</a> avec votre CNI et votre portrait. Nous vous contactons pour fixer le lieu, l’horaire et le tarif.</p></div>`);

R.apropos=async()=>{const [reviews,partners]=db?await Promise.all([q(db.from('site_reviews').select('display_name,rating,comment,created_at,avatar_path,is_anonymous').eq('approved',true).order('created_at',{ascending:false}).limit(30)).catch(()=>[]),q(db.from('establishments').select('id,name,kind,description,logo_path,website,address').eq('is_active',true).order('sort_order').order('name')).catch(()=>[])]):[[],[]];set(`<h2>À propos d’EFX STUDYPLACE</h2>
<div class="card"><p>EFX STUDYPLACE est une plateforme numérique de révision, d’études et d’approfondissement. Elle accompagne les étudiants et les élèves de l’enseignement secondaire et des premières années du supérieur, avec des cours PDF, des audios, des vidéos et des images.</p><p>La plateforme fait partie de l’univers EFX SCREEN, dirigé par M. François-Xavier Edoa, président directeur général. Sa devise : « L’excellence à la portée ».</p></div>
<div class="card"><h3>Ce que vous trouvez sur la plateforme</h3><ul><li><b>Cours</b> classés par année académique, niveau, filière et semestre, avec les fichiers à ouvrir ou à télécharger.</li><li><b>Culture</b> : livres, romans, vidéos éducatives et épreuves.</li><li><b>Formations</b> avec étapes, contenu réservé aux membres et certificat à la fin.</li><li><b>Projets</b> : soumettez le vôtre, suivez son avancement ou rejoignez celui d’un autre membre.</li><li><b>Produits et services</b> par catégorie, avec commande en ligne.</li><li><b>Cours de répétition</b>, attestations et primes de réduction.</li><li><b>Messagerie et groupes</b> : groupes d’enseignants, d’élèves et d’étudiants par formation, niveau ou classe, ainsi que groupes généraux.</li><li><b>Établissements</b> : gestionnaire lié à son compte existant, activités modifiables, abonnements aux établissements, événements, recrutements et candidatures.</li><li><b>Enseignants</b> : dossier d’état civil et de qualifications, demandes d’affectation aux formations et cours de répétition, avec validation administrative ou proposition directe.</li><li><b>LIVE</b> : lancement immédiat ou programmation, salle d’attente, rôles, discussion, partage de fichiers et rediffusions.</li><li><b>Agenda</b> : lecture des créneaux occupés, planification des tâches, suivi quotidien et export PDF.</li><li><b>Messagerie</b>, factures et fiches d’inscription téléchargeables, lecteur multimédia intégré pour les images, vidéos, audios et PDF, agrandissement/recadrage de la photo de profil, mode sombre et application installable.</li></ul></div>
<div class="grid"><div class="card"><h3>Notre mission</h3><p>Rendre les cours accessibles à tout moment, pour rattraper ce qui a été manqué ou mal compris en cours magistral.</p></div><div class="card"><h3>Nos domaines</h3><p>Éducation, numérique, social, religieux et technologie. <a href="#/services">Voir tous nos services</a>.</p></div><div class="card"><h3>Nos établissements partenaires</h3><p>Les établissements enregistrés et actifs sur EFX STUDYPLACE sont automatiquement présentés dans cet espace.</p><div class="grid">${partners.map(e=>`<article class="card">${e.logo_path?`<img src="${esc(pub(e.logo_path))}" alt="Logo ${esc(e.name)}" style="width:88px;height:88px;object-fit:contain">`:''}<h4>${esc(e.name)}</h4><p class="small">${esc(e.kind||'Établissement partenaire')}</p><p>${esc(e.description||e.address||'Partenaire EFX STUDYPLACE')}</p>${e.website?`<a href="${esc(safeL(e.website))}" target="_blank" rel="noopener">Visiter le site</a>`:''}</article>`).join('')||'<p class="small">Les établissements partenaires apparaîtront ici après leur enregistrement.</p>'}</div><p class="small">L’ESTLC, Université d’Ebolowa, à Ambam, est également présentée comme partenaire institutionnel. <a href="https://estlc.un-ebolowa.cm" target="_blank" rel="noopener">Voir son site</a>.</p></div></div>
<div class="card"><h3>Nous contacter</h3><p>Ambam, Ebolowa, Sud-Cameroun · B.P. 01 Ambam<br><a href="mailto:${CFG.mail}">${CFG.mail}</a><br>(+237) 689054370 / 678166542 / 693020377</p><a class="btn alt sm" href="#/contact">Écrire un message</a></div>
<div class="card"><h3>Bio du PDG</h3><p>La biographie du PDG est accessible sur demande, avec l’accord de l’administrateur.</p><a class="btn alt sm" href="#/bio">Bio du PDG</a></div>
<div class="card"><h3>Profils et accès</h3><p>EFX STUDYPLACE accueille les élèves, étudiants, enseignants et établissements. Le contenu et les outils proposés sont adaptés au profil connecté. Les rubriques Agenda, Formations, Cours de répétition, LIVE et les fonctions de contribution nécessitent un abonnement actif.</p></div><div class="card"><h3>Votre avis compte</h3><p>Évaluez votre expérience sur EFX STUDYPLACE et partagez un témoignage.</p><form id="site-review-form"><label>Votre nom (facultatif)<input name="display_name" maxlength="80" placeholder="Votre nom"></label><label class="row" style="align-items:center;gap:.5rem"><input type="checkbox" name="anonymous" style="width:auto"> Publier anonymement (sans nom ni photo de profil)</label><label>Votre note</label><div class="rating-stars" id="review-stars" role="radiogroup" aria-label="Note sur cinq étoiles">${[1,2,3,4,5].map(n=>`<button type="button" data-rating="${n}" aria-label="${n} étoile(s)">★</button>`).join('')}</div><textarea name="comment" rows="3" maxlength="1200" placeholder="Votre commentaire ou témoignage…" required></textarea><button class="btn">Envoyer mon avis</button></form><p class="small">Les avis publiés apparaissent ici afin de partager les expériences de la communauté.</p></div>
<div class="card"><h3>Avis et témoignages</h3><div id="site-reviews">${reviews.length?reviews.map(r=>`<article class="card review-card"><div style="color:#d49a00;font-size:1.1rem">${'★'.repeat(Math.max(0,Math.min(5,+r.rating||0)))}${'☆'.repeat(5-Math.max(0,Math.min(5,+r.rating||0)))}</div>${revHead(r)}<p>${esc(r.comment||'')}</p><span class="small">${r.created_at?new Date(r.created_at).toLocaleDateString(LOC):''}</span></article>`).join(''):'<p class="small">Aucun témoignage publié pour le moment.</p>'}</div></div>`);
let reviewRating=0;$('#review-stars')?.querySelectorAll('button').forEach(b=>b.onclick=()=>{reviewRating=+b.dataset.rating;$('#review-stars').querySelectorAll('button').forEach(x=>x.classList.toggle('selected',+x.dataset.rating<=reviewRating))});$('#site-review-form')?.addEventListener('submit',async ev=>{ev.preventDefault();if(!reviewRating)return toast('Choisissez une note avec les étoiles.',1);const v=Object.fromEntries(new FormData(ev.target));const{error}=await db.from('site_reviews').insert({display_name:v.anonymous?'Anonyme':((v.display_name||'').trim()||profile?.full_name||'Visiteur'),rating:reviewRating,comment:v.comment.trim(),approved:true,is_anonymous:!!v.anonymous});if(error)return toast('Envoi impossible : '+error.message,1);ev.target.reset();reviewRating=0;$('#review-stars').querySelectorAll('button').forEach(x=>x.classList.remove('selected'));toast('Merci ! Votre avis a été enregistré.');});};

R.contact=()=>{
  const em=user?.email&&!/eleves\.efxstudyplace\.com|^efxscreenm\+e/.test(user.email)?user.email:'';
  set(`<h2>Contact</h2><form id="mf" class="card narrow"><p>Votre message arrive dans la messagerie de l’administrateur, qui vous répond ${user?'dans votre messagerie':'par e-mail ou par téléphone'}.</p><input name="name" placeholder="Votre nom" value="${esc(profile?.full_name||'')}" required><input name="email" type="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="Votre e-mail" value="${esc(em)}"><input name="phone" type="tel" placeholder="Votre téléphone (facultatif)" value="${esc(profile?.phone||'')}"><input name="subject" placeholder="Sujet" required><textarea name="message" rows="5" placeholder="Votre message" required></textarea><p class="small">Indiquez un e-mail ou un téléphone pour recevoir la réponse.</p><button class="btn">Envoyer le message</button></form>
  <p class="small">Vous pouvez aussi écrire directement à <a href="mailto:${CFG.mail}">${CFG.mail}</a>.</p><div id="cls"></div>`);
  contactLinks();
  $('#mf').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),btn=e.target.querySelector('button');
    if(!user&&!(v.email||'').trim()&&!(v.phone||'').trim())return toast('Indiquez un e-mail ou un téléphone pour recevoir la réponse',1);
    btn.disabled=true;let saved=false,mailed=false;
    if(db){const{error}=await db.from('contact_messages').insert({user_id:user?.id??null,name:v.name.trim(),email:(v.email||'').trim().toLowerCase()||null,phone:(v.phone||'').trim()||null,subject:v.subject.trim(),message:v.message.trim()});saved=!error;if(error)console.error(error)}
    try{const r=await fetch('https://formsubmit.co/ajax/'+CFG.mail,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({...v,_subject:'EFX STUDYPLACE : nouveau message'})});const j=await r.json();mailed=j.success===true||j.success==='true'}catch(x){}
    if(saved||mailed){toast(user?'Message envoyé : la réponse arrivera dans votre messagerie':'Message envoyé : nous vous répondrons par e-mail ou par téléphone');e.target.reset()}
    else toast('Envoi impossible : écrivez-nous directement par e-mail',1);
    btn.disabled=false};
};

R.verification=async code=>{
  const c=decodeURIComponent(code||'');
  set(`<h2>Vérification d’un document</h2><p>Saisissez le code de validation imprimé sur le certificat ou l’attestation, ou scannez son QR code.</p><form id="vf" class="row"><input id="vc" value="${esc(c)}" placeholder="Code de validation" required autocomplete="off" autocapitalize="none" spellcheck="false" style="font-family:monospace"><button class="btn">Vérifier</button></form><div id="vr"></div>`);
  const run=async()=>{const v=$('#vc').value.trim().toLowerCase();if(!v)return;
    if(!db)return $('#vr').innerHTML='<p>Vérification indisponible : la base de données n’est pas connectée.</p>';
    const{data,error}=await db.rpc('verify_document',{p_code:v}),r=(data||[])[0];
    $('#vr').innerHTML=error?`<p class="small">${esc(error.message)}</p>`:r?`<div class="card" style="border:2px solid var(--ok)"><h3 class="ok">Document authentique</h3><p><b>${r.kind==='certificat'?'Certificat de formation':'Attestation de fin de cours'}</b> n° ${esc(r.no)}</p><p>Délivré à : <b>${esc(r.holder)}</b></p><p>${esc(r.title)}${r.detail?' · '+esc(r.detail):''}</p><p class="small">Délivré le ${dt(r.issued_at)}</p></div>`:'<div class="card" style="border:2px solid var(--ko)"><h3>Aucun document trouvé</h3><p>Ce code ne correspond à aucun document délivré par EFX STUDYPLACE.</p></div>'};
  $('#vf').onsubmit=e=>{e.preventDefault();run()};if(c)run();
};
R.confidentialite=()=>set(`<h2>Conditions d’utilisation et confidentialité</h2><div class="card"><p>Le service est réservé aux personnes majeures. Les contenus sont destinés à un usage personnel d’étude et ne peuvent pas être revendus ni redistribués.</p><p>Pour protéger les comptes, chaque adresse e-mail et chaque numéro de téléphone renseigné ne peuvent être associés qu’à un seul compte. Après 3 heures sans activité sur le site, la session est automatiquement déconnectée ; une nouvelle connexion est nécessaire pour accéder aux espaces réservés.</p><p>Nous collectons les informations que vous saisissez (compte, paiements, candidatures) uniquement pour fournir le service. Elles sont accessibles à l’administrateur et ne sont jamais vendues. Pour demander la suppression de vos données, écrivez à ${CFG.mail}.</p><p>L’assistant EFX enregistre les questions posées afin de s’améliorer. Pour répondre à des questions de culture générale, il peut interroger Wikipédia avec les mots de la question : ne saisissez pas d’informations personnelles dans le chat.</p><p>Les abonnements ne sont pas remboursables une fois l’accès activé. Un abonnement actif donne accès à tous les contenus premium jusqu’à sa date de fin.</p><p>Rubrique « Assimilés » et discussions : les membres de votre classe ou de votre niveau voient votre nom et votre photo de profil, et ne peuvent vous écrire qu’après que vous avez accepté de vous associer. Vous pouvez mettre fin à une association à tout moment. L’administrateur peut consulter les discussions pour modérer la plateforme.</p></div>`);

// ---------- Compte ----------
async function doLogin(v,needAdmin){
  const id=String(v.email||'').trim();v={email:id.includes('@')?id.toLowerCase():pseudo(id),password:v.password}; // un espace ou une majuscule ajoutés par le clavier du téléphone faisaient échouer la connexion
  let r1=await db.auth.signInWithPassword(v);
  if(r1.error&&!id.includes('@')){const r2=await db.auth.signInWithPassword({email:pseudoAlt(id),password:v.password});if(!r2.error){r1=r2;v.email=pseudoAlt(id)}}
  const{data,error}=r1;
  if(error)return toast(/not confirmed/i.test(error.message)?(v.email.endsWith('@'+PSEUDO)?'Compte en attente d’activation : contactez l’administrateur':'Confirmez d’abord votre e-mail (lien reçu à l’inscription)'):'E-mail ou mot de passe incorrect',1);
  try{if(window.PasswordCredential)await navigator.credentials.store(new PasswordCredential({id:v.email,password:v.password}))}catch(x){} // propose d’enregistrer le mot de passe dans Chrome
  await setUser(data.user);
  if(needAdmin&&!admin){await db.auth.signOut();return toast('Ce compte n’a pas les droits d’administrateur',1)}
  toast('Connexion réussie');location.hash=admin?'#/admin':(profile?.statut==='etablissement'||profile?.is_establishment_manager||localStorage.getItem('efx_preferred_profile')==='etablissement'?'#/creer-etablissement':'#/compte');
}
const authPage=mode=>{
  if(need())return;
  if(user){location.hash=admin?'#/admin':(profile?.statut==='etablissement'||profile?.is_establishment_manager||localStorage.getItem('efx_preferred_profile')==='etablissement'?'#/creer-etablissement':'#/compte');return}
  set(`${_susp?`<div class="card narrow" style="border-color:var(--ko)"><b>Votre compte est suspendu temporairement.</b> Contactez l’administrateur : <a href="mailto:${CFG.mail}">${CFG.mail}</a></div>`:''}<div class="card narrow"><h2>Connexion</h2><form id="lf"><input name="email" type="text" inputmode="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="E-mail (étudiants) ou téléphone (élèves)" required autocomplete="username"><input name="password" type="password" placeholder="Mot de passe" required autocomplete="current-password"><button class="btn">Se connecter</button></form><p class="small"><a href="#" id="fg">Mot de passe oublié ?</a></p></div>
  <div class="card narrow"><h2>Créer un compte</h2><form id="sf"><label>Je m’inscris comme<select name="statut" id="sst"><option value="etudiant">Étudiant (université)</option><option value="eleve">Élève (lycée ou primaire)</option><option value="enseignant">Enseignant</option><option value="etablissement">Gestionnaire d’établissement</option></select></label><input name="full_name" placeholder="Nom complet" required><input name="phone" id="sph" type="tel" inputmode="tel" placeholder="Téléphone (unique par compte)"><fieldset><legend>Photo de profil</legend><label>📷 Prendre une photo avec la caméra avant<input type="file" name="avatar-camera" accept="image/*" capture="user"></label><label>🖼️ Choisir une image dans ma galerie<input type="file" name="avatar-gallery" accept="image/*"></label><p class="small">Choisissez une seule des deux méthodes.</p><div id="signup-avatar-preview" class="avl"></div></fieldset><div id="sdyn"></div><input name="password" type="password" minlength="8" placeholder="Mot de passe (8 caractères minimum)" required autocomplete="new-password"><label class="chk"><input type="checkbox" required><span>J’accepte les <a href="#/confidentialite">conditions d’utilisation et la politique de confidentialité</a></span></label><button class="btn">Créer mon compte</button></form></div>
  ${devAdmin()?'<p class="small" style="text-align:center"><a href="#/admin-login">Espace administrateur</a></p>':''}`);
  const sdyn=()=>{
    const role=$('#sst').value,el=role==='eleve',teacher=role==='enseignant',est=role==='etablissement';
    $('#sph').required=el||teacher||est;
    if(el)$('#sdyn').innerHTML=`<div class="fields"><label>Parcours<select name="categorie" id="scat" required><option value="">Choisir</option><option value="lycee">Lycée</option><option value="primaire">École primaire</option></select></label><label>Classe unique<select name="classe" id="scl" required><option value="">Choisir d’abord le parcours</option></select></label></div><p class="small">Un seul parcours et une seule classe correspondante sont autorisés. Votre numéro de téléphone sert d’identifiant de connexion.</p>`;
    else if(teacher)$('#sdyn').innerHTML=`<fieldset><legend>État civil</legend><div class="fields"><label>Civilité<select name="civilite" required><option value="">Choisir</option><option>M.</option><option>Mme</option><option>Mlle</option></select></label><label>Date de naissance<input name="birth_date" type="date" required></label><label>Lieu de naissance<input name="birth_place" required></label><label>Nationalité<input name="nationality" value="Camerounaise" required></label><label>Genre<select name="gender" required><option value="">Choisir</option><option>Masculin</option><option>Féminin</option><option>Autre</option></select></label><label>Situation matrimoniale<select name="marital_status"><option value="">Choisir</option><option>Célibataire</option><option>Marié(e)</option><option>Autre</option></select></label><label>Adresse complète<input name="address" required></label></div></fieldset><fieldset><legend>Qualifications et expérience</legend><div class="fields"><label>Diplôme / qualification la plus élevée<input name="highest_qualification" required placeholder="Ex. Master en mathématiques"></label><label>Autres qualifications (séparées par des virgules)<input name="qualifications_text" placeholder="Licence, certification…"></label><label>Matières à dispenser (séparées par des virgules)<input name="subjects_text" required placeholder="Mathématiques, physique…"></label></div><label>Expérience professionnelle<textarea name="experience" rows="3"></textarea></label><label>E-mail professionnel<input name="email" type="email" required placeholder="Adresse e-mail"></label></fieldset><p class="small">Votre dossier enseignant sera enregistré avec votre compte. Après connexion et abonnement, vous pourrez postuler aux formations ou cours de répétition.</p>`;
    else if(est)$('#sdyn').innerHTML=`<div class="card"><b>Inscription du gestionnaire</b><p>Créez d’abord votre compte personnel. Une fois connecté, vous pourrez enregistrer l’établissement ; vos coordonnées de gestionnaire seront reprises automatiquement depuis ce compte.</p><label>E-mail du gestionnaire<input name="email" type="email" required placeholder="Votre e-mail"></label><label>Fonction dans l’établissement<input name="manager_title" placeholder="Directeur, promoteur, responsable…"></label></div>`;
    else $('#sdyn').innerHTML=`<div class="fields"><label>Niveau unique<select name="niveau" id="sn" required><option value="">Choisir</option>${[1,2,3,4,5].map(n=>`<option value="${n}">Niveau ${n}</option>`).join('')}</select></label><label>Filière unique<select name="filiere" id="sfl" required><option value="">Choisir d’abord le niveau</option></select></label></div><p class="small">Un seul niveau et une seule filière proposée pour ce niveau sont autorisés.</p><input name="email" type="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="E-mail" required autocomplete="username">`;
    if(el&&$('#scat'))$('#scat').onchange=()=>{$('#scl').innerHTML='<option value="">Choisir</option>'+(CLASSES[$('#scat').value]||[]).map(c=>`<option>${c}</option>`).join('')};
    if(!el&&!teacher&&!est&&$('#sn'))$('#sn').onchange=()=>{$('#sfl').innerHTML='<option value="">Choisir</option>'+filsFor($('#sn').value).map(f=>`<option>${f}</option>`).join('')};
  };
  $('#sst').onchange=sdyn;try{const preferred=localStorage.getItem('efx_preferred_profile');if(['eleve','etudiant','enseignant','etablissement'].includes(preferred))$('#sst').value=preferred}catch(e){}sdyn();
  const signupPhotoPreview=()=>{const f=avatarFile($('#sf'));if(f)$('#signup-avatar-preview').innerHTML=`<img src="${URL.createObjectURL(f)}" alt="Aperçu de la photo" style="width:76px;height:76px;object-fit:cover;border-radius:50%">`};
  $('#sf [name=avatar-camera]').onchange=()=>{$('#sf [name=avatar-gallery]').value='';signupPhotoPreview()};$('#sf [name=avatar-gallery]').onchange=()=>{$('#sf [name=avatar-camera]').value='';signupPhotoPreview()};
  $('#sf').closest('.card').hidden=mode==='login';$('#lf').closest('.card').hidden=mode==='signup';
  $('#lf').closest('.card').insertAdjacentHTML('beforeend','<p class="small">Pas encore de compte ? <a href="#/inscription">Créer un compte</a></p>');
  $('#sf').closest('.card').insertAdjacentHTML('beforeend','<p class="small">Déjà un compte ? <a href="#/connexion">Se connecter</a></p>');
  $('#lf').onsubmit=e=>{e.preventDefault();doLogin(Object.fromEntries(new FormData(e.target)),false)};
  $('#fg').onclick=async e=>{e.preventDefault();const m=$('#lf').email.value.trim().toLowerCase();if(!m)return toast('Saisissez d’abord votre e-mail',1);if(!m.includes('@'))return toast('Les comptes élèves se réinitialisent auprès de l’administrateur : écrivez-lui sur WhatsApp au 689054370',1);
    const{error}=await db.auth.resetPasswordForEmail(m,{redirectTo:location.href.split('#')[0]});
    error?toast(error.message,1):toast('Un lien de réinitialisation a été envoyé à cette adresse')};
  $('#sf').onsubmit=async e=>{e.preventDefault();
    const v=Object.fromEntries(new FormData(e.target)),el=v.statut==='eleve',student=v.statut==='etudiant',ph=digits(v.phone);
    if(el&&!/^\d{8,12}$/.test(ph))return toast('Saisissez un numéro de téléphone valide : c’est votre identifiant',1);
    if(el){
      if(!['lycee','primaire'].includes(v.categorie)||!(CLASSES[v.categorie]||[]).includes(v.classe))return toast('Choisissez une seule catégorie et une classe valide correspondante.',1);
      v.niveau='';v.filiere='';
    }
    if(student){
      const n=Number(v.niveau),tracks=filsFor(n);
      if(!Number.isInteger(n)||n<1||n>5||!v.filiere||!tracks.includes(v.filiere))return toast('Choisissez un seul niveau et une filière proposée pour ce niveau.',1);
      if(v.filiere.includes(',')||v.filiere.includes(';'))return toast('Une seule filière est autorisée.',1);
      v.categorie='universite';v.classe='';
    }
    const email=el?pseudo(v.phone):String(v.email||'').trim().toLowerCase(),pk='efx_av_'+email;
    const avatar=avatarFile(e.target);if(!avatar)return toast('Prenez une photo avec la caméra ou choisissez une image dans votre galerie',1);
    try{const b=await shrink(avatar);const d=await new Promise(r=>{const fr=new FileReader();fr.onload=()=>r(fr.result);fr.readAsDataURL(b)});localStorage.setItem(pk,d);if(el)localStorage.setItem('efx_av_'+pseudoAlt(v.phone),d)}catch(x){return toast('Photo illisible : choisissez une image (JPG, PNG ou WebP)',1)}
    const desired=v.statut;const subjects=(v.subjects_text||'').split(',').map(x=>x.trim()).filter(Boolean);const quals=(v.qualifications_text||'').split(',').map(x=>x.trim()).filter(Boolean);const opts={data:{full_name:v.full_name,phone:ph||v.phone,statut:el?'eleve':(desired==='enseignant'?'enseignant':'etudiant'),desired_profile:desired,categorie:v.categorie||null,classe:v.classe||null,niveau:v.niveau||null,filiere:v.filiere||null,civilite:v.civilite||null,birth_date:v.birth_date||null,birth_place:v.birth_place||null,nationality:v.nationality||null,gender:v.gender||null,marital_status:v.marital_status||null,address:v.address||null,highest_qualification:v.highest_qualification||null,qualifications:quals,subjects,experience:v.experience||null,manager_title:v.manager_title||null}};
    let su=await db.auth.signUp({email,password:v.password,options:opts});
    if(su.error&&el&&/invalid/i.test(su.error.message))su=await db.auth.signUp({email:pseudoAlt(v.phone),password:v.password,options:opts});
    const{data,error}=su;
    if(error){try{localStorage.removeItem(pk)}catch{}const msg=String(error.message||'');return toast(/profiles_phone_unique|numéro de téléphone|duplicate key/i.test(msg)?'Ce numéro de téléphone est déjà associé à un compte. Connectez-vous ou utilisez un autre numéro.':(/already|registered|unique/i.test(msg)?(el?'Ce numéro a déjà un compte : connectez-vous':'Cette adresse e-mail ou ce numéro a déjà un compte : connectez-vous'):(/database error saving new user/i.test(msg)?'Inscription impossible : vérifiez que cette adresse e-mail et ce numéro ne sont pas déjà utilisés.':msg)),1)}
    if(data.session){toast('Compte créé');location.hash=desired==='etablissement'?'#/creer-etablissement':'#/compte'}else toast(el?'Compte créé. Connectez-vous avec votre numéro de téléphone.':'Compte créé. Confirmez votre e-mail avec le lien reçu, puis connectez-vous.')};
};
R.connexion=()=>authPage('login');
R.inscription=()=>authPage('signup');
R.application=()=>{
  if(!user||!(sub||admin))return set('<div class="card narrow"><h2>Application</h2><p>L’installation de l’application est réservée aux abonnés connectés.</p><a class="btn" href="#/abonnement">Voir les abonnements</a></div>');
  const ios=/iphone|ipad|ipod/i.test(navigator.userAgent);
  set(`<h2>Télécharger l’application</h2><div class="card narrow" style="text-align:center"><img src="icon-192.png" alt="" width="96" height="96" style="border-radius:20px" onerror="this.remove()"><h3>EFX STUDYPLACE</h3><p>Ajoutez un raccourci sur l’écran d’accueil de votre téléphone : le site s’ouvre comme une application, en plein écran.</p>${isApp()?'<p class="ok">L’application est déjà installée sur cet appareil.</p>':_dip?'<button class="btn" id="inst">Installer l’application</button>':''}</div>
  ${isApp()?'':`<div class="card narrow"><h3>${_dip?'Si le bouton ne fonctionne pas':'Installation manuelle'}</h3>${ios?'<ol><li>Ouvrez ce site dans <b>Safari</b>.</li><li>Appuyez sur le bouton <b>Partager</b> (carré avec une flèche).</li><li>Choisissez <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.</li></ol>':'<ol><li>Ouvrez ce site dans <b>Chrome</b>.</li><li>Appuyez sur le menu <b>⋮</b> en haut à droite.</li><li>Choisissez <b>Installer l’application</b> ou <b>Ajouter à l’écran d’accueil</b>.</li><li>Confirmez avec <b>Installer</b> ou <b>Ajouter</b>.</li></ol>'}</div>`}`);
  const b=$('#inst');
  if(b)b.onclick=async()=>{_dip.prompt();const r=await _dip.userChoice;_dip=null;toast(r.outcome==='accepted'?'Installation en cours…':'Installation annulée');R.application()};
};

// ---------- Recherche ----------
const STOP=new Set('how do does did the of to is are am was were my me you your it its in on for and or can could would please with at by from this that there here what which who whom where when why i le la les un une des de du d l et ou a au aux en dans sur pour par avec sans est sont que qui quoi comment quand je tu il elle nous vous ils me te se ce cet cette ces mon ma mes ton ta tes votre vos notre nos y pas ne plus c qu s j m t n on si ai as avez avons peut peux puis veux voudrais svp merci'.split(' '));
const norm=t=>String(t||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const toks=t=>norm(t).split(/[^a-z0-9]+/).filter(w=>w.length>1&&!STOP.has(w));
const PAGES=[['accueil','Accueil','accueil annonces carrousel presentation'],['cours','Cours','cours pdf filiere niveau semestre annee academique documents audio video image'],['culture','Culture','livres romans videos educatives epreuves bibliotheque'],['projets','Projets','projet suivi feuille de route taches equipe'],['services','Produits et services','bureautique infographie programmation education patisserie telecom'],['abonnement','Abonnement','prix tarif mensuel trimestriel semestriel annuel mobile money orange mtn'],['candidature','Candidature','concours estlc repetition inscription formulaire'],['modalites','Modalités d’accès','modalites acces paiement etapes'],['apropos','À propos','presentation mission efx screen'],['contact','Contact','contact message email telephone'],['connexion','Se connecter','connexion inscription compte mot de passe']];
async function loadAll(){
  if(!db)return;
  await loadCatalog();
  _c=await q(db.from('contents').select('*').order('created_at',{ascending:false}));
  _svdb=await q(db.from('services').select('*'));
  if(user)_pl=await q(db.from('projects').select('*'));
}
function find(qs){
  const T=toks(qs),yrs=YEARS.filter(y=>T.some(t=>/^20\d\d$/.test(t)&&y.includes(t))),W=T.filter(t=>!/^20\d\d$/.test(t));
  const all=(h,w)=>{h=h+' '+h.replace(/[^a-z0-9 ]/g,'');return w.length>0&&w.every(x=>h.includes(x))};
  const cat=[];
  if(W.length&&!isPupil())CAT.forEach(([fs,sm,rows])=>fs.forEach(f=>rows.forEach(r=>{if(all(norm(`${f} niveau ${Math.ceil(sm/2)} semestre ${ROM[sm]} s${sm} ${r[0]} ec${f}${r[1]} ${r[2]}`),W))cat.push({f,n:Math.ceil(sm/2),s:sm,t:r[2],ec:'EC'+f+r[1],y:yrs[0]||_yr})})));
  const docs=_c.filter(c=>canSee(c)&&all(norm([c.title,c.description,c.filiere,c.niveau&&'niveau '+c.niveau,c.semestre,c.ue_code,c.annee_academique,c.category,c.kind,c.section==='culture'?'culture':'cours'].join(' ')),T));
  const pages=PAGES.filter(p=>all(norm(p[1]+' '+p[2]),T));
  const svc=[...SV.flatMap(([k,v])=>v.map(t=>({k,t}))),..._svdb.map(x=>({k:x.category,t:x.title+(x.description?'. '+x.description:'')}))].filter(x=>all(norm(x.k+' '+x.t),T));
  const prj=_pl.filter(p=>all(norm([p.title,p.summary,p.domain,p.owner_name].join(' ')),T));
  return{cat,docs,pages,svc,prj};
}
function goCat(f,n,y){_sel={f,n};_yr=y;if(location.hash==='#/cours/pdf')route();else location.hash='#/cours/pdf'}
function resHtml(r){
  const row=h=>`<div class="card" style="margin-bottom:.5rem">${h}</div>`,sec=(t,a)=>a.length?`<h3>${t} (${a.length})</h3>`+a.join(''):'';
  const out=sec('Pages',r.pages.map(p=>row(`<a href="#/${p[0]}"><b>${p[1]}</b></a>`)))
   +sec('Cours du catalogue',r.cat.slice(0,40).map(x=>row(`<b>${esc(x.t)}</b> <span class="small">${x.ec} · ${x.f} · Niveau ${x.n} · Semestre ${ROM[x.s]} · ${x.y}</span> <button class="btn sm" onclick="goCat('${x.f}',${x.n},'${x.y}')">Voir</button>`)))
   +sec('Documents',r.docs.slice(0,40).map(c=>row(`<b>${esc(c.title)}</b> <span class="small">${esc([c.section==='culture'?'culture':'cours',c.category||c.kind,c.annee_academique,c.filiere,c.niveau&&'Niveau '+c.niveau].filter(Boolean).join(' · '))}</span> <button class="btn sm" onclick="openFile(${c.id})">Ouvrir</button> ${dlBtn(c)}`)))
   +sec('Projets',r.prj.map(p=>row(`<a href="#/projet/${p.id}"><b>${esc(p.title)}</b></a> <span class="small">${esc(p.owner_name)}</span>`)))
   +sec('Services',r.svc.slice(0,20).map(x=>row(`<b>${esc(x.k)}</b> : ${esc(x.t)}`)));
  return out||'<p>Aucun résultat. Essayez d’autres mots (matière, filière, année, titre…).</p>';
}
R.recherche=async a=>{
  const term=decodeURIComponent(a||'');
  set(`<h2>Rechercher dans le site</h2><form id="sq" class="row"><input id="qi" type="search" value="${esc(term)}" placeholder="Cours, années, documents, projets…" aria-label="Rechercher"><button class="btn">Rechercher</button></form><div id="sr"><p>Chargement…</p></div>`);
  await loadAll();
  const go=()=>{const v=$('#qi').value.trim();$('#sr').innerHTML=v?resHtml(find(v)):'<p class="small">Tapez un mot : matière, filière, année académique (ex. 2024-2025), titre d’un livre, d’une épreuve ou d’un projet.</p>'};
  $('#sq').onsubmit=e=>{e.preventDefault();go()};$('#qi').oninput=go;go();
};

// ---------- Culture ----------
R.culture=async(cat='tous')=>{
  const C={tous:'Tout',livre:'Livres',roman:'Romans',video:'Vidéos éducatives',epreuve:'Épreuves',autre:'Autres'};
  if(!C[cat])cat='tous';
  await loadAll();
  const tabs=`<div class="tabs">${Object.entries(C).map(([k,t])=>`<a class="btn sm ${k===cat?'':'alt'}" href="#/culture/${k}">${t}</a>`).join('')}</div>`;
  set(`<h2>Culture</h2><p>Livres, romans, vidéos éducatives, épreuves et autres ressources à consulter et à télécharger.</p>${tabs}<div class="row"><input id="cq" type="search" placeholder="Rechercher dans la culture…" aria-label="Rechercher"></div><div id="list" class="grid"></div>`);
  const draw=()=>{const k=toks($('#cq').value);$('#list').innerHTML=_c.filter(c=>c.section==='culture'&&canSee(c)&&(cat==='tous'||c.category===cat)&&k.every(w=>norm([c.title,c.description,c.annee_academique,c.filiere].join(' ')).includes(w))).map(contentCard).join('')||`<p>Aucun document pour le moment.${db?'':' La connexion à la base de données n’est pas configurée.'}</p>`};
  $('#cq').oninput=draw;draw();
};

// ---------- Projets ----------
const dtt=d=>new Date(d).toLocaleString(LOC,{dateStyle:'short',timeStyle:'short'});
const loginCard=t=>set(`<div class="card narrow"><h2>${t}</h2><p>Connectez-vous pour continuer.</p><a class="btn" href="#/connexion">Se connecter</a></div>`);
async function joinReq(id){const{error}=await db.rpc('request_join',{pid:id});error?toast(error.message,1):(toast('Demande envoyée'),route())}
async function decide(pid,uid,ok_){const{error}=await db.rpc('decide_join',{pid:pid,p_uid:uid,accept:ok_});error?toast(error.message,1):(toast(ok_?'Membre accepté':'Demande refusée'),route())}
async function projFile(p){const r=await db.storage.from('projects').createSignedUrl(p,3600);r.error?toast('Fichier indisponible',1):window.open(r.data.signedUrl,'_blank','noopener')}
async function taskEdit(id,v){if(!v.trim())return;const{error}=await db.from('project_tasks').update({label:v.trim()}).eq('id',id);error?toast(error.message,1):toast('Tâche modifiée')}
async function taskDone(id,v){const{error}=await db.from('project_tasks').update({is_done:v,done_at:v?new Date().toISOString():null}).eq('id',id);error?toast(error.message,1):route()}
async function taskDel(id){if(!confirm('Supprimer cette tâche ?'))return;const{error}=await db.from('project_tasks').delete().eq('id',id);error?toast(error.message,1):route()}
async function delProject(id){
  if(!confirm('Supprimer définitivement ce projet, ses tâches et ses fichiers ?'))return;
  const d=await q(db.from('project_details').select('roadmap_path').eq('project_id',id)),u=await q(db.from('project_updates').select('file_path').eq('project_id',id));
  const paths=[...d.map(x=>x.roadmap_path),...u.map(x=>x.file_path)].filter(Boolean);
  if(paths.length)await db.storage.from('projects').remove(paths);
  const{error}=await db.from('projects').delete().eq('id',id);error?toast(error.message,1):(toast('Projet supprimé'),route());
}
R.projets=async()=>{
  if(need())return;if(!user)return loginCard('Projets');
  const[ps,mine]=await Promise.all([q(db.from('projects').select('*').order('created_at',{ascending:false})),q(db.from('project_members').select('project_id,status').eq('user_id',user.id))]);
  _pl=ps;const st={};mine.forEach(m=>st[m.project_id]=m.status);
  set(`<h2>Projets</h2><p>Soumettez votre projet pour être suivi, ou rejoignez celui d’un autre membre (avec l’accord du porteur du projet ou de l’administrateur).</p>${sub||admin?'<a class="btn" href="#/projet-nouveau">Soumettre un projet</a>':'<a class="btn alt" href="#/abonnement">S’abonner pour soumettre un projet</a>'}<div class="row sep"><input id="pq" type="search" placeholder="Rechercher un projet…" aria-label="Rechercher"></div><div id="pl" class="grid"></div>`);
  const draw=()=>{const k=toks($('#pq').value);$('#pl').innerHTML=ps.filter(p=>k.every(w=>norm([p.title,p.summary,p.domain,p.owner_name].join(' ')).includes(w))).map(p=>`<div class="card pc"><span class="tag">${p.status==='completed'?'terminé':'en cours'}</span><h3>${esc(p.title)}</h3><p class="small">${esc(p.owner_name)}${p.domain?' · '+esc(p.domain):''} · ${dt(p.created_at)}</p><p>${esc(p.summary)}</p><progress value="${p.tasks_done}" max="${p.tasks_total||1}"></progress><p class="small">${p.tasks_done}/${p.tasks_total} tâches</p>${admin||st[p.id]==='accepted'?`<a class="btn sm" href="#/projet/${p.id}">Ouvrir</a>`:st[p.id]==='pending'?'<span class="small">Demande en attente</span>':st[p.id]==='rejected'?'<span class="small">Demande refusée</span>':`<button class="btn sm" onclick="${sub||admin?`joinReq(${p.id})`:`location.hash='#/abonnement'` }">${sub||admin?'Demander à rejoindre':'S’abonner pour rejoindre'}</button>`}</div>`).join('')||'<p>Aucun projet pour le moment.</p>'};
  $('#pq').oninput=draw;draw();
};
R['projet-nouveau']=()=>{
  if(need())return;if(!user)return loginCard('Soumettre un projet');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
  let T=[{num:1,label:''}];
  set(`<h2>Soumettre un projet</h2><form id="pj" class="card"><div class="fields"><label>Titre du projet<input name="title" required></label><label>Domaine<input name="domain" placeholder="Logistique, informatique, mécanique…"></label><label>Date de début<input type="date" name="start_date"></label><label>Date de fin prévue<input type="date" name="end_date"></label></div>
  <label>Résumé (visible par tous les membres)<textarea name="summary" rows="2" maxlength="250" required></textarea></label><label>Description détaillée (visible par l’équipe)<textarea name="description" rows="4" required></textarea></label><label>Objectifs<textarea name="objectives" rows="3"></textarea></label>
  <label>Feuille de route (PDF, Word, image…)<input type="file" name="roadmap" accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,image/*"></label>
  <h3>Tâches de la feuille de route</h3><p class="small">Numéro et libellé de chaque tâche. Vous pourrez les modifier ou les supprimer ici, et plus tard depuis la page du projet.</p><div id="tk"></div><button type="button" class="btn alt sm" id="addt">Ajouter une tâche</button>
  <p class="small">En validant, le projet est enregistré avec la date et l’heure, et transmis à l’administrateur.</p><button class="btn" id="pjs">Valider et soumettre le projet</button></form>`);
  const draw=()=>{$('#tk').innerHTML=T.map((t,i)=>`<div class="row"><input type="number" min="1" value="${t.num}" data-i="${i}" data-f="num" style="flex:0 0 5.5rem" aria-label="Numéro de la tâche"><input value="${esc(t.label)}" data-i="${i}" data-f="label" placeholder="Libellé de la tâche" aria-label="Libellé"><button type="button" class="btn sm danger" data-del="${i}">Supprimer</button></div>`).join('')};
  draw();
  $('#tk').oninput=e=>{const i=e.target.dataset.i;if(i!=null)T[i][e.target.dataset.f]=e.target.dataset.f==='num'?+e.target.value:e.target.value};
  $('#tk').onclick=e=>{const d=e.target.dataset.del;if(d!=null){T.splice(+d,1);draw()}};
  $('#addt').onclick=()=>{T.push({num:Math.max(0,...T.map(t=>t.num||0))+1,label:''});draw()};
  $('#pj').onsubmit=async e=>{e.preventDefault();
    const v=Object.fromEntries(new FormData(e.target)),tk=T.map(t=>({num:t.num,label:(t.label||'').trim()})),btn=$('#pjs');
    if(!tk.length||tk.some(t=>!t.label||!t.num))return toast('Chaque tâche doit avoir un numéro et un libellé',1);
    if(new Set(tk.map(t=>t.num)).size!==tk.length)return toast('Les numéros de tâches doivent être différents',1);
    btn.disabled=true;
    try{
      let path=null;const f=v.roadmap;
      if(f&&f.size){path=user.id+'/roadmap-'+Date.now()+'-'+f.name.replace(/[^\w.-]/g,'_');const u=await db.storage.from('projects').upload(path,f);if(u.error)throw u.error}
      const{data,error}=await db.rpc('create_project',{p_title:v.title,p_summary:v.summary,p_domain:v.domain||null,p_description:v.description,p_objectives:v.objectives||null,p_start:v.start_date||null,p_end:v.end_date||null,p_roadmap:path,p_tasks:tk});
      if(error)throw error;
      fetch('https://formsubmit.co/ajax/'+CFG.mail,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'EFX STUDYPLACE : nouveau projet « '+v.title+' »',projet:v.title,auteur:`${profile?.full_name||''} (${user.email})`,date_et_heure:new Date().toLocaleString('fr-FR'),domaine:v.domain,resume:v.summary,description:v.description,objectifs:v.objectives,taches:tk.map(t=>t.num+'. '+t.label).join('\n'),feuille_de_route:f&&f.size?f.name:'(aucune)',lien:location.href.split('#')[0]+'#/projet/'+data})}).catch(()=>{});
      toast('Projet enregistré');location.hash='#/projet/'+data;
    }catch(x){toast(x.message||'Échec de l’enregistrement',1);btn.disabled=false}};
};
R.projet=async id=>{
  if(need())return;if(!user)return loginCard('Projet');
  id=+id;
  const p=(await q(db.from('projects').select('*').eq('id',id)))[0];
  if(!p)return set('<div class="card"><p>Projet introuvable.</p><a class="btn" href="#/projets">Retour aux projets</a></div>');
  const mem=await q(db.from('project_members').select('*').eq('project_id',id));
  const mine=mem.find(m=>m.user_id===user.id),can=admin||mine?.status==='accepted',owner=admin||p.owner_id===user.id;
  const top=`<a href="#/projets" class="small">Retour aux projets</a><h2>${esc(p.title)}</h2><p><span class="tag">${p.status==='completed'?'terminé le '+dt(p.completed_at):'en cours'}</span> <span class="small">par ${esc(p.owner_name)} · soumis le ${dtt(p.created_at)}</span></p><progress value="${p.tasks_done}" max="${p.tasks_total||1}"></progress><p class="small">${p.tasks_done}/${p.tasks_total} tâches terminées</p>`;
  if(!can)return set(top+`<div class="card"><p>${esc(p.summary)}</p><p class="small">Le détail du projet est réservé à ses membres.</p>${mine?.status==='pending'?'<p>Votre demande est en attente de validation.</p>':mine?.status==='rejected'?'<p>Votre demande a été refusée.</p>':`<button class="btn" onclick="joinReq(${id})">Demander à rejoindre</button>`}</div>`);
  const[dd,tasks,ups]=await Promise.all([q(db.from('project_details').select('*').eq('project_id',id)),q(db.from('project_tasks').select('*').eq('project_id',id).order('num')),q(db.from('project_updates').select('*').eq('project_id',id).order('id',{ascending:false}))]);
  const d=dd[0]||{},acc=mem.filter(m=>m.status==='accepted'),pend=mem.filter(m=>m.status==='pending');
  set(top+`<button class="btn sm" onclick="openProjectChat(${id})">Discussion de l’équipe</button> <a class="btn sm alt" href="#/live">🔴 Live du projet</a><div class="card pc"><p>${esc(p.summary)}</p>${d.description?`<h3>Description</h3><p style="white-space:pre-line">${esc(d.description)}</p>`:''}${d.objectives?`<h3>Objectifs</h3><p style="white-space:pre-line">${esc(d.objectives)}</p>`:''}<p class="small">${d.start_date?'Début : '+dt(d.start_date)+' · ':''}${d.end_date?'Fin prévue : '+dt(d.end_date):''}</p>${d.roadmap_path?`<button class="btn sm" onclick="projFile('${esc(d.roadmap_path)}')">Télécharger la feuille de route</button>`:''}</div>
  <h3>Tâches</h3><div class="tw"><table><tr><th>N°</th><th>Tâche</th><th>État</th>${owner?'<th>Action</th>':''}</tr>${tasks.map(t=>`<tr><td>${t.num}</td><td>${owner?`<input value="${esc(t.label)}" onchange="taskEdit(${t.id},this.value)">`:esc(t.label)}</td><td>${owner?`<input type="checkbox" ${t.is_done?'checked':''} onchange="taskDone(${t.id},this.checked)"> `:(t.is_done?'terminée ':'à faire ')}${t.done_at?`<span class="small">${dtt(t.done_at)}</span>`:''}</td>${owner?`<td><button class="btn sm danger" onclick="taskDel(${t.id})">Supprimer</button></td>`:''}</tr>`).join('')}</table></div>
  ${owner?`<form id="nt" class="row"><input name="num" type="number" min="1" value="${Math.max(0,...tasks.map(t=>t.num))+1}" style="flex:0 0 5.5rem" aria-label="Numéro"><input name="label" placeholder="Nouvelle tâche" required aria-label="Libellé"><button class="btn sm">Ajouter la tâche</button></form>`:''}
  <h3 class="sep">Progression</h3>${owner?`<form id="up" class="card"><label>Où en êtes-vous par rapport à la feuille de route ?<textarea name="body" rows="3" required></textarea></label><div class="fields"><label>Tâche terminée (facultatif)<select name="task"><option value="">Aucune</option>${tasks.filter(t=>!t.is_done).map(t=>`<option value="${t.id}">${t.num}. ${esc(t.label)}</option>`).join('')}</select></label><label>Fichier (facultatif)<input type="file" name="file"></label></div><button class="btn">Envoyer la progression</button></form>`:''}
  ${ups.map(u=>`<div class="card upd"><span class="tag">${dtt(u.created_at)}</span><p style="white-space:pre-line">${esc(u.body)}</p>${u.file_path?`<button class="btn sm alt" onclick="projFile('${esc(u.file_path)}')">Télécharger le fichier</button>`:''}</div>`).join('')||'<p>Aucune progression envoyée pour le moment.</p>'}
  <h3 class="sep">Équipe</h3><div class="card"><ul>${acc.map(m=>`<li>${esc(m.full_name)} <span class="small">${m.role==='owner'?'porteur du projet':'membre'}</span> ${owner&&m.user_id!==p.owner_id?`<button class="btn sm danger" onclick="removeProjectMember(${id},'${m.user_id}')">Retirer</button>`:''}</li>`).join('')}</ul></div>
  ${owner&&pend.length?`<h3>Demandes pour rejoindre</h3>${pend.map(m=>`<div class="card"><b>${esc(m.full_name)}</b> <span class="small">${dtt(m.created_at)}</span> <button class="btn sm" onclick="decide(${id},'${m.user_id}',true)">Accepter</button> <button class="btn sm danger" onclick="decide(${id},'${m.user_id}',false)">Refuser</button></div>`).join('')}`:''}`);
  if(owner){
    $('#nt').onsubmit=async e=>{e.preventDefault();const f=e.target,{error}=await db.from('project_tasks').insert({project_id:id,num:+f.num.value,label:f.label.value.trim()});error?toast(error.code==='23505'?'Ce numéro de tâche existe déjà':error.message,1):route()};
    $('#up').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      try{let path=null;if(v.file&&v.file.size){path=user.id+'/progress-'+Date.now()+'-'+v.file.name.replace(/[^\w.-]/g,'_');const u=await db.storage.from('projects').upload(path,v.file);if(u.error)throw u.error}
        const r=await db.from('project_updates').insert({project_id:id,user_id:user.id,body:v.body,file_path:path});if(r.error)throw r.error;
        if(v.task){const t=await db.from('project_tasks').update({is_done:true,done_at:new Date().toISOString()}).eq('id',+v.task);if(t.error)throw t.error}
        toast('Progression envoyée');route()}catch(x){toast(x.message||'Échec de l’envoi',1)}};
  }
};

R['admin-login']=()=>{
  if(need())return;
  if(admin){location.hash='#/admin';return}
  set(`<div class="card narrow"><h2>Espace administrateur</h2><p class="small">Accès réservé au propriétaire de la plateforme.</p><form id="af2"><input name="email" type="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="E-mail administrateur" required autocomplete="username"><input name="password" type="password" placeholder="Mot de passe" required autocomplete="current-password"><button class="btn">Accéder au tableau de bord</button></form><p class="small"><a href="#" id="fg">Mot de passe oublié ?</a> · <a href="#/connexion">Connexion utilisateur</a></p></div>`);
  $('#af2').onsubmit=e=>{e.preventDefault();doLogin(Object.fromEntries(new FormData(e.target)),true)};
  $('#fg').onclick=async e=>{e.preventDefault();const m=$('#af2').email.value.trim().toLowerCase();if(!m)return toast('Saisissez d’abord votre e-mail',1);
    const{error}=await db.auth.resetPasswordForEmail(m,{redirectTo:location.href.split('#')[0]});
    error?toast(error.message,1):toast('Un lien de réinitialisation a été envoyé à cette adresse')};
};
R['nouveau-mot-de-passe']=()=>{
  if(need())return;
  set(`<form id="np" class="card narrow"><h2>Nouveau mot de passe</h2><input type="email" name="username" value="${esc(user?.email||'')}" autocomplete="username" tabindex="-1" style="position:absolute;left:-9999px" aria-hidden="true"><input name="password" type="password" minlength="8" placeholder="Nouveau mot de passe (8 caractères minimum)" required autocomplete="new-password"><button class="btn">Enregistrer</button></form>`);
  $('#np').onsubmit=async e=>{e.preventDefault();const{error}=await db.auth.updateUser({password:e.target.password.value});
    error?toast(error.message,1):(toast('Mot de passe modifié'),location.hash=admin?'#/admin':'#/compte')};
};
function lvlCard(){
  if(!profile)return '';
  if(profile.statut==='eleve')return `<div class="card"><h3>Mon parcours</h3><p>Élève · ${esc(({lycee:'Lycée',primaire:'Primaire'})[profile.categorie]||'')} · classe <b>${esc(profile.classe||'—')}</b></p></div>`;
  if(!profile.niveau)return `<form id="lv0" class="card"><h3>Mon niveau</h3><p class="small">Choisissez votre niveau et votre filière (une seule fois). Ils déterminent les cours que vous pouvez télécharger.</p><div class="fields"><label>Niveau<select name="niveau" id="n0" required><option value="">Choisir</option>${[1,2,3,4,5].map(n=>`<option value="${n}">Niveau ${n}</option>`).join('')}</select></label><label>Filière<select name="filiere" id="f0" required><option value="">Choisir d’abord le niveau</option></select></label></div><button class="btn">Enregistrer</button></form>`;
  const head=`<div class="card"><h3>Mon parcours</h3><p>Niveau <b>${profile.niveau}</b> · filière <b>${esc(profile.filiere||'—')}</b> · année académique ${esc(profile.level_year||'—')}</p>`;
  if(_lvlReq&&_lvlReq.status==='pending')return head+'<p>Votre demande de passage au niveau supérieur est en attente de validation par l’administrateur.</p></div>';
  if(!lvlDue())return head+(_lvlReq&&_lvlReq.status==='rejected'&&_lvlReq.year===profile.level_year?'<p class="small">Votre dernière demande de passage n’a pas été validée.</p>':'')+'</div>';
  const nl=profile.niveau+1,fs=filsFor(nl);
  return `<div class="card" style="border:2px solid var(--gold)"><h3>L’année ${esc(profile.level_year)} est terminée</h3><p>Passez-vous au niveau ${nl} ? Joignez une image de votre relevé de notes : l’administrateur la consultera avant de valider.</p>
  <form id="lvr"><label>Image du relevé de notes<input type="file" name="releve" accept="image/*" required></label><label>Filière au niveau ${nl}<select name="filiere" required>${fs.map(f=>`<option ${f===profile.filiere?'selected':''}>${f}</option>`).join('')}</select></label><button class="btn">Demander le passage au niveau ${nl}</button></form>
  <p class="sep small">Vous redoublez ? <button class="btn alt sm" id="keep">Rester au niveau ${profile.niveau}</button></p></div>`;
}
R.compte=async()=>{
  if(need())return;
  if(!user){location.hash='#/connexion';return}
  const p=await q(db.from('payments').select('*').eq('user_id',user.id).order('id',{ascending:false}));
  const apps=await q(db.from('applications').select('*').eq('user_id',user.id).order('id',{ascending:false}));_myPays=p;_myApps=apps;
  _myCerts=await q(db.from('certificates').select('*').eq('user_id',user.id));_myAtts=await q(db.from('attestations').select('*').eq('user_id',user.id));
  const u=avUrl(profile?.avatar_path),n=profile?.full_name||'';
  set(`<h2>Mon compte</h2>
  ${lvlCard()}
  <form id="pf2" class="card"><h3>Mon profil</h3><div class="avl" id="avp">${u?`<img class="profile-photo-open" data-profile-photo src="${esc(u)}" alt="Photo de profil" title="Afficher / rogner la photo">`:`<b>${esc((n||user.email)[0].toUpperCase())}</b>`}</div>
  <fieldset><legend>Changer la photo de profil</legend><label>📷 Prendre une photo avec la caméra avant<input type="file" name="avatar-camera" accept="image/*" capture="user"></label><label>🖼️ Choisir une image dans ma galerie<input type="file" name="avatar-gallery" accept="image/*"></label><p class="small">Choisissez une seule des deux méthodes.</p></fieldset>
  <div class="fields"><label>Nom complet<input name="full_name" value="${esc(n)}" required></label><label>Téléphone<input name="phone" type="tel" value="${esc(profile?.phone||'')}"></label>${isPupil()?'':`<label>E-mail<input name="email" type="email" autocapitalize="none" autocorrect="off" spellcheck="false" value="${esc(user.email)}" required></label>`}</div>
  <button class="btn">Enregistrer les modifications</button></form>
  <form id="pw" class="card"><h3>Changer le mot de passe</h3><input type="email" name="username" value="${esc(user.email)}" autocomplete="username" tabindex="-1" style="position:absolute;left:-9999px" aria-hidden="true"><input name="password" type="password" minlength="8" placeholder="Nouveau mot de passe (8 caractères minimum)" required autocomplete="new-password"><button class="btn">Modifier le mot de passe</button></form>
  ${docsCard()}
  <div class="card"><p>${sub?`Abonnement <b>${esc(sub.plan_id)}</b> actif jusqu’au ${dt(sub.ends_at)}.`:'Aucun abonnement actif.'}</p><a class="btn" href="#/abonnement">${sub?'Prolonger':'S’abonner'}</a> <button class="btn alt" onclick="db.auth.signOut().then(()=>location.hash='#/accueil')">Se déconnecter</button>${(sub||admin)&&!isApp()?' <a class="btn alt" href="#/application">Télécharger l’application</a>':''}</div><h3>Mes candidatures</h3>${tbl(apps.map(a=>({...a,type:a.form_title||a.kind,statut:{pending:'en attente',validated:'validée',rejected:'rejetée'}[a.status]})),['created_at','type','statut'],a=>a.status==='validated'?`<button class="btn sm" onclick="ficheMy(${a.id})">Fiche d’inscription (PDF)</button>`:'')}<h3>Mes paiements et factures</h3>${tbl(p.map(x=>({...x,objet:x.label||x.plan_id})),['created_at','objet','amount','method','tx_ref','status'],x=>x.status==='approved'?`<button class="btn sm" onclick="invMy(${x.id})">Facture (PDF)</button>`:'')}`);
  if($('#lv0')){
    $('#n0').onchange=()=>{$('#f0').innerHTML='<option value="">Choisir</option>'+filsFor($('#n0').value).map(f=>`<option>${f}</option>`).join('')};
    $('#lv0').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      const{error}=await db.from('profiles').update({niveau:+v.niveau,filiere:v.filiere,level_year:YEARS[0]}).eq('id',user.id);
      error?toast(error.message,1):(await loadProfile(),toast('Niveau enregistré'),route())};
  }
  if($('#lvr')){
    $('#lvr').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      try{const b=await fit(v.releve),path='releves/'+user.id+'/'+Date.now()+'.jpg';
        const u=await db.storage.from('docs').upload(path,b,{contentType:'image/jpeg'});if(u.error)throw u.error;
        const r=await db.rpc('request_level',{p_file:path,p_filiere:v.filiere});if(r.error)throw r.error;
        _lvlReq=(await q(db.from('level_requests').select('*').eq('user_id',user.id).order('id',{ascending:false}).limit(1)))[0]||null;
        toast('Demande envoyée : l’administrateur va consulter votre relevé');waBanner('Bonjour, je demande le passage au niveau supérieur sur EFX STUDYPLACE ('+(profile?.full_name||'')+').');route()}catch(x){toast(x.message||'Échec de l’envoi',1)}};
    $('#keep').onclick=async()=>{if(!confirm('Confirmer que vous restez au même niveau pour la nouvelle année ?'))return;const r=await db.rpc('keep_level');r.error?toast(r.error.message,1):(await loadProfile(),route())};
  }
  $('#avp')?.addEventListener('click',()=>openAvatarCrop($('#avp img')?.src||avUrl(profile?.avatar_path)));
  const profilePhotoPreview=()=>{const f=avatarFile($('#pf2')); if(f)$('#avp').innerHTML=`<img src="${URL.createObjectURL(f)}" alt="Aperçu">`};
  $('#pf2 [name=avatar-camera]').onchange=()=>{$('#pf2 [name=avatar-gallery]').value='';profilePhotoPreview()};$('#pf2 [name=avatar-gallery]').onchange=()=>{$('#pf2 [name=avatar-camera]').value='';profilePhotoPreview()};
  $('#pf2').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),avatar=avatarFile(e.target),btn=e.target.querySelector('button');btn.disabled=true;
    try{
      if(avatar&&avatar.size)await saveAvatar(await shrink(avatar));
      const{error}=await db.from('profiles').update({full_name:v.full_name.trim(),phone:v.phone.trim()}).eq('id',user.id);if(error)throw error;
      let msg='Profil mis à jour';
      if(v.email&&v.email.trim().toLowerCase()!==user.email.toLowerCase()){const r=await db.auth.updateUser({email:v.email.trim()});if(r.error)throw r.error;msg='Profil mis à jour. Confirmez le changement d’e-mail avec le lien envoyé à la nouvelle adresse.'}
      await loadProfile();drawMe();toast(msg);
    }catch(x){toast(x.message||'Modification impossible',1)}
    btn.disabled=false};
  $('#pw').onsubmit=async e=>{e.preventDefault();const{error}=await db.auth.updateUser({password:e.target.password.value});error?toast(error.message,1):(toast('Mot de passe modifié'),e.target.reset())};
};

function banner(h){const b=$('#bn');if(!b)return;if(!h){b.hidden=true;return}b.innerHTML=h+' <button class="btn sm alt" onclick="banner()">Fermer</button>';b.hidden=false}
const WA='237689054370';
const waLink=t=>'https://wa.me/'+WA+'?text='+encodeURIComponent(t);
function waBanner(t){banner('Demande enregistrée. <a href="'+waLink(t)+'" target="_blank" rel="noopener">Prévenir aussi l’administrateur sur WhatsApp</a>')}

// ---------- Documents PDF : factures et fiches d'inscription ----------
const SITE_DESC='Plateforme numérique de révision, d’études et d’approfondissement : cours, audios, vidéos et images pour la remise à niveau des étudiants.';
const SITE_CONTACT='Ambam, Ebolowa, Sud-Cameroun · B.P. 01 Ambam · '+CFG.mail+' · (+237) 689054370 / 678166542 / 693020377';
const T_=v=>String(v??'').replace(/[\u202f\u00a0]/g,' ').replace(/[\u2018\u2019]/g,"'").replace(/[\u201c\u201d]/g,'"');
const toData=async url=>{const b=await(await fetch(url)).blob();return new Promise((ok_,ko)=>{const r=new FileReader();r.onload=()=>ok_(r.result);r.onerror=ko;r.readAsDataURL(b)})};
const DECO={
  facture:{bg:[252,250,243],c1:[184,134,11],wm:'FACTURE',kind:'band'},
  fiche:{bg:[250,248,240],c1:[138,101,8],wm:'FICHE D’INSCRIPTION',kind:'frame'},
  attestation:{bg:[255,252,240],c1:[184,134,11],wm:'ATTESTATION',kind:'double'},
  certificat:{bg:[255,252,240],c1:[184,134,11],wm:'CERTIFICAT',kind:'seal'}};
function pdfDeco(doc,type){
  const D=DECO[type];if(!D)return;
  const draw=()=>{
    doc.setFillColor(...D.bg);doc.rect(0,0,PG.W,PG.H,'F');
    doc.setTextColor(...D.c1.map(v=>v+Math.round((255-v)*.86)));doc.setFont('helvetica','bold');doc.setFontSize(D.wm.length>12?34:52);doc.text(T_(D.wm),PG.W/2,PG.H/2+12,{align:'center',angle:PG.W>PG.H?25:35});
    doc.setDrawColor(...D.c1);doc.setFillColor(...D.c1);
    if(D.kind==='band'){doc.rect(0,0,PG.W,5,'F');doc.rect(0,PG.H-5,PG.W,5,'F');doc.setLineWidth(.4);doc.roundedRect(7,9,PG.W-14,PG.H-18,3,3)}
    else if(D.kind==='frame'){doc.setLineWidth(.8);doc.roundedRect(6,6,PG.W-12,PG.H-12,4,4);doc.setLineWidth(.2);doc.roundedRect(8.5,8.5,PG.W-17,PG.H-17,3,3)}
    else{doc.setLineWidth(1.4);doc.roundedRect(6,6,198,285,5,5);doc.setLineWidth(.3);doc.roundedRect(9.5,9.5,191,278,4,4);
      [[15,15],[195,15],[15,282],[195,282]].forEach(([x,y])=>{doc.setLineWidth(.4);doc.circle(x,y,2,'F');doc.circle(x,y,4,'S')})}
    if(D.kind==='seal'){const x=105,y=258;doc.setFillColor(...D.c1);doc.circle(x,y,15,'F');doc.setDrawColor(255,252,240);doc.setLineWidth(.6);doc.circle(x,y,12.5,'S');doc.circle(x,y,11,'S');
      doc.setTextColor(255,252,240);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('EFX',x,y+1,{align:'center'});doc.setFontSize(4.8);doc.text('STUDYPLACE',x,y+5.2,{align:'center'})}
    doc.setTextColor(0);doc.setDrawColor(0);doc.setLineWidth(.2);
  };
  draw();const ap=doc.addPage.bind(doc);doc.addPage=function(){ap.apply(doc,arguments);draw();return doc};
}
let PG={W:210,H:297};
function pdfNew(land){if(!window.jspdf){toast('Le module PDF n’est pas chargé : vérifiez votre connexion internet puis rechargez la page',1);return null}
  PG=land?{W:297,H:210}:{W:210,H:297};return new window.jspdf.jsPDF({unit:'mm',format:'a4',orientation:land?'landscape':'portrait'})}
const pdfNewL=()=>pdfNew(true);
async function pdfHead(doc){
  try{doc.addImage(await toData('icon-192.png'),'PNG',14,10,22,22)}catch(e){}
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.setTextColor(138,101,8);doc.text('EFX STUDYPLACE',40,16);
  doc.setFont('helvetica','normal');doc.setFontSize(8.5);doc.setTextColor(60);
  const d=doc.splitTextToSize(T_(SITE_DESC),PG.W-55),c=doc.splitTextToSize(T_(SITE_CONTACT),PG.W-55);
  doc.text(d,40,21);doc.text(c,40,21+d.length*3.7+1);
  const y=Math.max(36,21+(d.length+c.length)*3.7+5);
  doc.setDrawColor(184,134,11);doc.setLineWidth(.6);doc.line(14,y,PG.W-14,y);doc.setTextColor(0);
  return y+9;
}
function pdfFoot(doc){
  const n=doc.getNumberOfPages(),t=new Date(),who=profile?.full_name||user?.email||'';
  const txt=T_(`Imprimé par ${who} le ${t.toLocaleDateString('fr-FR')} à ${t.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`);
  for(let i=1;i<=n;i++){doc.setPage(i);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(90);doc.text(txt,14,PG.H-8,{align:'left'});doc.text(`Page ${i}/${n}`,PG.W-14,PG.H-8,{align:'right'})}
}
function pdfSec(doc,y,t,x0=14,w=PG.W-28){if(y>PG.H-27){doc.addPage();y=20}doc.setFillColor(246,233,189);doc.roundedRect(x0,y-5,w,7,1.5,1.5,'F');doc.setFont('helvetica','bold');doc.setFontSize(10.5);doc.setTextColor(60,40,0);doc.text(T_(t),x0+2,y);doc.setTextColor(0);return y+8}
function pdfKV(doc,y,k,v,x0=14,w=PG.W-28){
  const kw=Math.min(56,w*0.38);
  doc.setFont('helvetica','bold');doc.setFontSize(9.5);const kl=doc.splitTextToSize(T_(k),kw-4);doc.setFont('helvetica','normal');const lines=doc.splitTextToSize(T_(v||'—'),w-kw-8),h=Math.max(6.5,Math.max(lines.length,kl.length)*4.6+2);
  if(y+h>PG.H-17){doc.addPage();y=20}
  doc.setDrawColor(215);doc.setLineWidth(.2);doc.roundedRect(x0,y-4.5,w,h,1.5,1.5);
  doc.setFont('helvetica','bold');doc.text(kl,x0+2,y);
  doc.setFont('helvetica','normal');doc.text(lines,x0+kw+4,y);return y+h;
}
let SIGN=null;
async function loadSign(){if(!db)return false;if(SIGN===null)SIGN=(await q(db.from('site_signatory').select('*').limit(1)))[0]||false;return SIGN}
async function pdfSign(doc,y){
  const g=await loadSign();if(!g||!g.signature_path)return y;
  if(y>PG.H-51){doc.addPage();y=22}y+=6;
  try{const u=db.storage.from('signature').getPublicUrl(g.signature_path).data.publicUrl;doc.addImage(await toData(u),'JPEG',PG.W-62,y,48,24)}catch(e){}
  return y+30;
}
async function invoicePdf(p,client){
  const doc=pdfNewL();if(!doc)return;pdfDeco(doc,'facture');
  let y=await pdfHead(doc);
  const yr=new Date(p.approved_at||p.created_at).getFullYear(),no=`FAC-${yr}-${String(p.id).padStart(5,'0')}`;
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.setTextColor(0);doc.text('FACTURE / REÇU',14,y);doc.setFontSize(11);doc.text('N° '+no,PG.W-14,y,{align:'right'});y+=7;
  doc.setFont('helvetica','normal');doc.setFontSize(9.5);doc.text(T_('Date de validation : '+dtt(p.approved_at||p.created_at)),14,y);y+=9;
  const y0=y,wl=132,xr=154,wr=PG.W-14-xr;
  let yl=pdfSec(doc,y0,'Client',14,wl);
  yl=pdfKV(doc,yl,'Nom',client.name,14,wl);yl=pdfKV(doc,yl,'E-mail',client.email,14,wl);yl=pdfKV(doc,yl,'Téléphone',client.phone,14,wl);yl+=5;
  yl=pdfSec(doc,yl,'Paiement',14,wl);
  yl=pdfKV(doc,yl,'Moyen de paiement',payM(p.method).label,14,wl);yl=pdfKV(doc,yl,'Référence de la transaction',p.tx_ref,14,wl);yl=pdfKV(doc,yl,'Statut','Payée et validée',14,wl);
  let yr2=pdfSec(doc,y0,'Détail',xr,wr);
  const plan=ALLPLANS.find(x=>x.id===p.plan_id),des=p.kind==='candidature'?(p.label||'Frais de candidature'):'Abonnement '+(plan?plan.label.toLowerCase():'')+' à la plateforme EFX STUDYPLACE';
  doc.setFont('helvetica','bold');doc.setFontSize(9.5);doc.setDrawColor(184,134,11);doc.setLineWidth(.3);
  doc.text('Désignation',xr+2,yr2);doc.text('Qté',xr+wr-38,yr2);doc.text('Montant',xr+wr-2,yr2,{align:'right'});yr2+=2;doc.line(xr,yr2,xr+wr,yr2);yr2+=5;
  doc.setFont('helvetica','normal');const dl=doc.splitTextToSize(T_(des),wr-48);doc.text(dl,xr+2,yr2);doc.text('1',xr+wr-38,yr2);doc.text(T_(fmt(p.amount)),xr+wr-2,yr2,{align:'right'});yr2+=dl.length*4.6+3;
  doc.line(xr,yr2,xr+wr,yr2);yr2+=3;
  doc.setFillColor(246,233,189);doc.roundedRect(xr,yr2,wr,11,2,2,'F');doc.setFont('helvetica','bold');doc.setFontSize(11.5);doc.text('TOTAL PAYÉ',xr+3,yr2+7.2);doc.text(T_(fmt(p.amount)),xr+wr-3,yr2+7.2,{align:'right'});yr2+=14;
  y=Math.max(yl,yr2)+2;
  y=await pdfSign(doc,y);doc.setFont('times','italic');doc.setFontSize(12);doc.setTextColor(120,84,8);doc.text('Merci pour votre confiance.',14,PG.H-20);
  pdfFoot(doc);doc.save(no+'.pdf');
}
const LBL={nom:'Nom',prenom:'Prénom',sexe:'Sexe',date_naissance:'Date de naissance',lieu_naissance:'Lieu de naissance',telephone:'Téléphone',cni:'N° CNI ou passeport',delivrance:'Date de délivrance',residence:'Lieu de résidence',adresse:'Adresse',email:'E-mail',situation:'Statut matrimonial',langue:'Première langue',nationalite:'Nationalité',region:'Région',departement:'Département',handicap:'Handicap',handicap_desc:'Description du handicap',filiere:'Filière',diplome:'Diplôme',serie:'Série ou spécialité',annee:'Année d’obtention',mention:'Mention',etablissement:'Établissement d’obtention',pays_diplome:'Pays d’obtention',centre_examen:'Centre d’examen',centre_depot:'Centre de dépôt',site:'Site de formation',pere:'Père ou tuteur',tel_pere:'Téléphone du père ou tuteur',mere:'Mère ou tutrice',tel_mere:'Téléphone de la mère ou tutrice',matieres:'Matières à renforcer',documents:'Pièces justificatives fournies',message:'Message'};
const GROUPS=[['Informations personnelles',['nom','prenom','sexe','date_naissance','lieu_naissance','telephone','cni','delivrance','residence','adresse','email','situation','langue','nationalite','region','departement','handicap','handicap_desc']],['Informations académiques',['filiere','diplome','serie','annee','mention','etablissement','pays_diplome','matieres']],['Informations liées au concours',['centre_examen','centre_depot','site']],['Famille',['pere','tel_pere','mere','tel_mere']],['Pièces justificatives',['documents']]];
async function fichePdf(a,mine){
  const doc=pdfNew();if(!doc)return;pdfDeco(doc,'fiche');
  let y=await pdfHead(doc);
  const d=a.data||{},lab=Object.assign({},LBL,d._labels||{}),title=a.kind==='concours'?'Concours ESTLC':a.kind==='repetition'?'Cours de répétition':(a.form_title||'Formation');
  const no=`INS-${new Date(a.created_at).getFullYear()}-${String(a.id).padStart(5,'0')}`,y0=y;
  doc.setFont('helvetica','bold');doc.setFontSize(16);doc.text(T_('FICHE D’INSCRIPTION'),14,y);y+=8;
  doc.setFontSize(11);doc.text(T_(title),14,y);y+=6;
  doc.setFont('helvetica','normal');doc.setFontSize(9.5);
  doc.text('N° '+no,14,y);y+=5;doc.text(T_('Déposée le '+dtt(a.created_at)),14,y);y+=5;
  doc.text(T_('Statut : '+(a.status==='validated'?'validée le '+dtt(a.validated_at):a.status==='rejected'?'rejetée':'en attente de validation')),14,y);y+=5;
  if(a.amount)doc.text(T_('Montant réglé : '+fmt(a.amount)),14,y);
  doc.setDrawColor(150);doc.setLineWidth(.3);doc.rect(160,y0-6,36,46);
  if(d.portrait_file){try{const r=await db.storage.from('docs').createSignedUrl(d.portrait_file,600);if(r.data){const im=await toData(r.data.signedUrl);doc.addImage(im,'JPEG',160.5,y0-5.5,35,45)}}catch(e){}}
  else{doc.setFontSize(8);doc.setTextColor(120);doc.text('Photo',178,y0+17,{align:'center'});doc.setTextColor(0)}
  y=Math.max(y+6,y0+46);
  const shown=new Set();
  const row=k=>{if(d[k]==null||d[k]==='')return;shown.add(k);y=pdfKV(doc,y,lab[k]||k,d[k])};
  for(const[t,keys]of GROUPS){const ks=keys.filter(k=>d[k]!=null&&d[k]!=='');if(!ks.length)continue;y=pdfSec(doc,y+2,t);ks.forEach(row);y+=2}
  const rest=Object.keys(d).filter(k=>!shown.has(k)&&!k.startsWith('_')&&!/_file$/.test(k));
  if(rest.length){y=pdfSec(doc,y+2,a.kind==='formation'?'Informations':'Autres informations');rest.forEach(row)}
  const files=Object.keys(d).filter(k=>/_file$/.test(k));if(files.length){y=pdfSec(doc,y+2,'Pièces jointes');y=pdfKV(doc,y,'Fichiers déposés',files.length+' fichier(s) enregistré(s) sur la plateforme')}
  y=await pdfSign(doc,y);pdfFoot(doc);doc.save(no+'.pdf');
}
async function invMy(id){const p=_myPays.find(x=>x.id===id);if(p)invoicePdf(p,{name:profile?.full_name,email:user.email,phone:profile?.phone})}
async function ficheMy(id){const a=_myApps.find(x=>x.id===id);if(a)fichePdf(a,true)}
async function invAdmin(id){const p=_admPays.find(x=>x.id===id);if(p)invoicePdf(p,{name:p.profiles?.full_name,email:'',phone:p.profiles?.phone})}
async function ficheAdmin(id){const a=_apps.find(x=>x.id===id);if(a)fichePdf(a)}
async function decideApp(id,st){
  if(st==='validated'){const g=await loadSign();if(!g||!g.signature_path)return toast('Ajoutez d’abord l’image de votre signature dans Portfolio',1)}
  const r=await db.rpc('decide_application',{aid:id,p_status:st});if(r.error)return toast(r.error.message,1);
  for(const p of await q(db.from('payments').select('id').eq('application_id',id).eq('status','pending')))
    st==='validated'?await db.rpc('approve_payment',{pid:p.id}):await db.from('payments').update({status:'rejected'}).eq('id',p.id);
  toast(st==='validated'?'Candidature validée':'Candidature rejetée');route();
}

// ---------- Tableau de bord administrateur ----------
const guess=n=>{if(/youtu\.?be|vimeo\./i.test(String(n)))return 'video';const e=(String(n).split('?')[0].split('.').pop()||'').toLowerCase();
  return /^(pdf)$/.test(e)?'pdf':/^(docx?|odt|rtf|txt)$/.test(e)?'word':/^(xlsx?|xlsm|csv|ods)$/.test(e)?'excel':/^(pptx?|odp|ppsx)$/.test(e)?'powerpoint':/^(mp3|wav|m4a|aac|ogg|opus|flac)$/.test(e)?'audio':/^(mp4|webm|mov|mkv|avi)$/.test(e)?'video':/^(jpe?g|png|gif|webp|svg|avif)$/.test(e)?'image':'autre'};
async function del(t,id){if(!confirm('Supprimer définitivement cet élément ?'))return;const{error}=await db.from(t).delete().eq('id',id);error?toast(error.message,1):route()}
async function payAct(id,ok_){let fn='approve_payment';if(ok_){const pp=(await q(db.from('payments').select('plan_id').eq('id',id)))[0];if(pp&&/^(ens|etab|cart)-/.test(pp.plan_id))fn='approve_payment_v4'}const r=ok_?await db.rpc(fn,{pid:id}):await db.from('payments').update({status:'rejected'}).eq('id',id);r.error?toast(r.error.message,1):(toast(ok_?'Abonnement activé':'Paiement rejeté'),route())}
function csv(rows){const k=[...new Set(rows.flatMap(r=>Object.keys(r)))];const c=v=>`"${String(v??'').replace(/"/g,'""')}"`;
  const b=new Blob(['\ufeff'+[k.map(c).join(';'),...rows.map(r=>k.map(x=>c(r[x])).join(';'))].join('\n')],{type:'text/csv'});
  const a=document.createElement('a');a.href=URL.createObjectURL(b);a.download='candidatures.csv';a.click()}
R.admin=async(tab='contenus')=>{
  if(need())return;
  if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2><p>Cette page est réservée à l’administrateur.</p></div>');
  const T=[['contenus','Contenus'],['messages','Messages'],['etablissements','Établissements'],['reglages','Réglages'],['tarifs','Tarifs répétition'],['commandes','Commandes'],['contacts','Contacts'],['formations','Formations'],['enseignants','Enseignants'],['primes','Primes'],['attestations','Attestations'],['cours','Ajouter un cours'],['catalogue','Catalogue'],['accueil','Accueil'],['services','Services'],['import','Importer les cours'],['paiements','Paiements'],['abonnes','Abonnés'],['admins','Administrateurs'],['utilisateurs','Utilisateurs'],['niveaux','Passages de niveau'],['formulaires','Formulaires'],['projets','Projets'],['chatbot','Chatbot'],['candidatures','Candidatures'],['tarifs-ab','Tarifs d’abonnement'],['paie','Paie et primes'],['evaluer','Évaluations'],['espaces','Espaces de répétition'],['documents','Attestations et certificats délivrés'],['suppressions','Suppressions de compte'],['cahier','Cahier des charges'],['etapes-tarifs','Étapes et tarifs'],['moyens-paiement','Moyens de paiement'],['assistant','Assistant EFX']];
  const GROUPS=[['Contenus et accueil',['contenus','accueil','services','cours','catalogue','import','etablissements']],['Utilisateurs',['utilisateurs','admins','enseignants','niveaux','evaluer','paie']],['Paiements et demandes',['paiements','abonnes','candidatures','commandes','formulaires','attestations','primes','tarifs','tarifs-ab','etapes-tarifs','moyens-paiement','documents','suppressions','cahier','assistant']],['Formations et projets',['formations','espaces','projets']],['Communication',['messages','chatbot','contacts']],['Réglages',['reglages']]];
  const used=new Set(GROUPS.flatMap(g=>g[1])),other=T.map(x=>x[0]).filter(k=>!used.has(k)),lab=k=>(T.find(x=>x[0]===k)||[k,k])[1];
  if(other.length)GROUPS.push(['Autres',other]);
  const adminIcons={contenus:'📚',messages:'✉️',etablissements:'🏫',reglages:'⚙️',tarifs:'💰',commandes:'🛒',contacts:'📨',formations:'🎓',enseignants:'👨‍🏫',primes:'🎁',attestations:'📜',cours:'➕',catalogue:'🗂️',accueil:'🏠',services:'🛠️',import:'📥',paiements:'💳',abonnes:'👥',admins:'🛡️',utilisateurs:'👤',niveaux:'📈',formulaires:'📝',projets:'🧩',chatbot:'🤖',candidatures:'📋','tarifs-ab':'💳',paie:'💶',evaluer:'⭐',espaces:'🗂️',documents:'🎓',suppressions:'🗑️',cahier:'📑','etapes-tarifs':'🪜','moyens-paiement':'💰',assistant:'🤖'};
  const head=`<h2>Tableau de bord</h2><div class="adm-bar"><button class="btn" id="am-t" type="button" aria-expanded="false" onclick="const m=document.getElementById('am-m');m.hidden=!m.hidden;this.setAttribute('aria-expanded',String(!m.hidden))">☰ ${adminIcons[tab]||'📌'} ${esc(lab(tab))}</button></div><div id="am-m" class="adm-menu" hidden>${GROUPS.map(([g,ks])=>`<div class="adm-g"><b>${g}</b>${ks.filter(k=>T.some(x=>x[0]===k)).map(k=>`<a class="${k===tab?'on':''}" href="#/admin/${k}">${adminIcons[k]||'•'} ${lab(k)}</a>`).join('')}</div>`).join('')}</div>`;
  const dbtn=t=>x=>`<button class="btn sm danger" onclick="del('${t}',${x.id})">Supprimer</button>`;
  if(tab==='contenus'){
    const rows=await q(db.from('contents').select('*').order('id',{ascending:false})),svx=await svcAll();
    set(head+`<form id="af" class="card"><h3>Ajouter un contenu</h3><div class="fields"><label>Type<select name="kind"><option value="auto">Détecter automatiquement</option><option value="pdf">PDF</option><option value="word">Word</option><option value="excel">Excel</option><option value="powerpoint">PowerPoint</option><option value="audio">Audio</option><option value="video">Vidéo</option><option value="image">Image</option><option value="autre">Autre</option></select></label><label>Titre<input name="title" required></label><label>Section<select name="section"><option value="cours">Cours</option><option value="culture">Culture</option><option value="service">Produit / service</option><option value="repetition">Cours de répétition (inscrits)</option></select></label><label>Catégorie (culture)<select name="category"><option value="">Aucune</option><option value="livre">Livre</option><option value="roman">Roman</option><option value="video">Vidéo éducative</option><option value="epreuve">Épreuve</option><option value="autre">Autre</option></select></label><label>Visible par<select name="audience"><option value="tous">Tous</option><option value="etudiant">Étudiants</option><option value="eleve">Élèves</option></select></label><label>Niveaux ou classes concernés (facultatif, plusieurs possibles)<select name="classe" multiple size="6"><optgroup label="Étudiants">${[1,2,3,4,5].map(n=>`<option value="N${n}">Niveau ${n}</option>`).join('')}</optgroup><optgroup label="Lycée">${CLASSES.lycee.map(c=>`<option>${c}</option>`).join('')}</optgroup><optgroup label="Primaire">${CLASSES.primaire.map(c=>`<option>${c}</option>`).join('')}</optgroup></select></label><label><span><input type="checkbox" name="is_public"> Fichier public (visible par tous)</span></label><label>Année académique<select name="annee_academique"><option value="">Toutes les années</option>${YEARS.map(y=>`<option>${y}</option>`).join('')}</select></label><label>Filière<input name="filiere" placeholder="TTL, GLTCO, AMA, GSI, GSA"></label><label>Niveau<input name="niveau" placeholder="1 à 5"></label><label>Semestre<input name="semestre"></label><label>Code UE / EC<input name="ue_code"></label></div>
    <label>Description<textarea name="description" rows="2"></textarea></label><label>Service concerné (section « Produit / service »)<select name="service_key"><option value="">Aucun</option>${svcOpts(svx)}</select></label><div class="fields"><label>Prix indicatif en FCFA (facultatif)<input name="price" type="number" min="0"></label><label><span><input type="checkbox" name="orderable" checked> Afficher le bouton « Commander »</span></label></div>
    <label><span><input type="checkbox" name="is_premium" checked> Réservé aux abonnés</span></label>
    <label>Fichier (PDF, Word, Excel, PowerPoint, audio, vidéo, image… 50 Mo max)<input type="file" name="file"></label><label>ou lien externe (contenus gratuits uniquement)<input name="url" type="url"></label><button class="btn">Ajouter à la base</button></form>${tbl(rows,['id','kind','title','section','category','audience','classe','annee_academique','filiere','niveau','semestre','ue_code','is_premium','size_bytes'],dbtn('contents'))}`);
    $('#af').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),prem=v.is_premium==='on',file=v.file;let path=(v.url||'').trim();
      if(file&&file.size){path=(v.section==='repetition'?'repetition/':(prem?'premium/':'free/'))+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const u=await db.storage.from('cours').upload(path,file);if(u.error)return toast(u.error.message,1)}
      if(!path)return toast('Ajoutez un fichier ou un lien',1);
      if(prem&&/^https?:/.test(path))return toast('Un contenu premium doit être un fichier téléversé',1);
      const{error}=await db.from('contents').insert({kind:v.kind==='auto'?guess(file&&file.size?file.name:path):v.kind,mime_type:file&&file.size?file.type||null:null,size_bytes:file&&file.size?file.size:null,title:v.title,description:v.description,section:v.section||'cours',service_key:v.section==='service'?(v.service_key||null):null,price:v.price?+v.price:null,orderable:v.orderable==='on',category:v.category||null,audience:v.audience||'tous',classe:[...e.target.querySelector('[name=classe]').selectedOptions].map(o=>o.value).join(',')||null,is_public:v.is_public==='on',annee_academique:v.annee_academique||null,filiere:v.filiere,niveau:v.niveau,semestre:v.semestre,ue_code:v.ue_code,file_path:path,is_premium:prem});
      error?toast(error.message,1):(toast('Contenu ajouté'),route())};
  }else if(tab==='accueil'){
    const sl=await q(db.from('slides').select('*').order('sort_order').order('id')),an=await q(db.from('announcements').select('*').order('id',{ascending:false}));
    _home={slides:sl,announcements:an};
    const act=t=>x=>`<button class="btn sm alt" onclick="toggleHome('${t}',${x.id},${!x.is_active})">${x.is_active?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="delHome('${t}',${x.id})">Supprimer</button>`;
    set(head+`<form id="sf2" class="card"><h3>Ajouter une image ou une vidéo au carrousel</h3><div class="fields"><label>Image (facultative si vidéo)<input type="file" name="image" accept="image/*"></label><label>Lien de la vidéo (YouTube ou .mp4, facultatif)<input name="video_url" type="url"></label><label>ou fichier vidéo (MP4 ou WebM, 50 Mo max)<input type="file" name="video" accept="video/mp4,video/webm"></label><label>Légende (facultatif)<input name="caption"></label><label>Lien (facultatif)<input name="link" placeholder="#/abonnement ou https://…"></label><label>Ordre d’affichage<input name="sort_order" type="number" value="0"></label></div><button class="btn">Ajouter au carrousel</button></form>
    ${tbl(sl.map(x=>({...x,etat:x.is_active?'affichée':'masquée'})),['id','caption','sort_order','etat','created_at'],act('slides'))}
    <form id="af3" class="card" style="margin-top:1.5rem"><h3>Publier une annonce</h3><div class="fields"><label>Titre<input name="title" required></label><label>Image (facultatif)<input type="file" name="image" accept="image/*"></label><label>Lien (facultatif)<input name="link" placeholder="#/candidature ou https://…"></label><label>Lien de la vidéo (YouTube ou fichier .mp4, facultatif)<input name="video_url" type="url"></label><label>ou fichier vidéo (MP4 ou WebM, 50 Mo max)<input type="file" name="video" accept="video/mp4,video/webm"></label><label>Visible jusqu’au (facultatif)<input name="ends_at" type="date"></label></div><label>Texte<textarea name="body" rows="3"></textarea></label><label><span><input type="checkbox" name="is_pinned"> Épingler en premier</span></label><button class="btn">Publier l’annonce</button></form>
    <form id="ac3" class="card"><h3>Ajouter du contenu à une annonce (page « Voir plus »)</h3><div class="fields"><label>Annonce<select name="aid" required><option value="">Choisir</option>${an.map(x=>`<option value="${x.id}">${esc(x.title)}</option>`).join('')}</select></label><label>Titre du contenu<input name="title" required></label></div><label>Description (facultatif)<textarea name="description" rows="2"></textarea></label><label>Fichier (image, vidéo, PDF, audio…)<input type="file" name="file"></label><label>ou lien externe (YouTube…)<input name="url" type="url"></label><button class="btn">Ajouter le contenu</button></form>
    ${tbl(an.map(x=>({...x,etat:x.is_active?'affichée':'masquée',epinglee:x.is_pinned?'oui':''})),['id','title','etat','epinglee','ends_at','created_at'],act('announcements'))}`);
    $('#sf2').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      try{const hi=v.image&&v.image.size,hv=v.video&&v.video.size,vu=(v.video_url||'').trim();if(!hi&&!hv&&!vu)throw new Error('Ajoutez une image, un lien vidéo ou un fichier vidéo');const ip=hi?await upImg(v.image,'slides'):null,vp=hv?await upVideo(v.video):null;const{error}=await db.from('slides').insert({image_path:ip,video_url:vu||null,video_path:vp,caption:v.caption||null,link:v.link||null,sort_order:+v.sort_order||0});if(error)throw error;toast('Ajouté au carrousel');route()}catch(x){toast(x.message||'Échec de l’ajout',1)}};
    $('#ac3').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),file=v.file;
      try{let path=(v.url||'').trim();
        if(file&&file.size){path='free/annonces/'+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_');const u=await db.storage.from('cours').upload(path,file);if(u.error)throw u.error}
        if(!path)throw new Error('Ajoutez un fichier ou un lien');
        const r=await db.from('contents').insert({section:'annonce',announcement_id:+v.aid,kind:guess(file&&file.size?file.name:path),title:v.title,description:v.description||null,file_path:path,mime_type:file&&file.size?file.type||null:null,size_bytes:file&&file.size?file.size:null,is_published:true,is_premium:false,audience:'tous'});
        if(r.error)throw r.error;toast('Contenu ajouté à l’annonce');route()}catch(x){toast(x.message||'Échec',1)}};
    $('#af3').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      try{const p=v.image&&v.image.size?await upImg(v.image,'annonces'):null,vp=v.video&&v.video.size?await upVideo(v.video):null;
        const{error}=await db.from('announcements').insert({title:v.title,body:v.body||null,link:v.link||null,image_path:p,video_url:v.video_url||null,video_path:vp,is_pinned:v.is_pinned==='on',ends_at:v.ends_at?new Date(v.ends_at+'T23:59:59').toISOString():null});if(error)throw error;toast('Annonce publiée');route()}catch(x){toast(x.message||'Échec de la publication',1)}};
  }else if(tab==='services'){
    const rows=await q(db.from('services').select('*').order('id',{ascending:false}));
    set(head+`<form id="sv" class="card"><h3>Ajouter un service ou une offre</h3><div class="fields"><label>Catégorie<input name="category" required></label><label>Titre<input name="title" required></label></div><label>Description<textarea name="description" rows="2"></textarea></label><button class="btn">Ajouter à la base</button></form>${tbl(rows,['id','category','title','description'],dbtn('services'))}`);
    $('#sv').onsubmit=async e=>{e.preventDefault();const{error}=await db.from('services').insert(Object.fromEntries(new FormData(e.target)));error?toast(error.message,1):(toast('Service ajouté'),route())};
  }else if(tab==='paiements'){
    const rows=(await q(db.from('payments').select('*,profiles(full_name,phone)').order('id',{ascending:false})));_admPays=rows;
    set(head+'<p class="small">Vérifiez la référence dans vos SMS Mobile Money avant de valider. Les paiements liés à une candidature se valident aussi depuis l’onglet Candidatures.</p>'+tbl(rows.map(x=>({...x,client:`${x.profiles?.full_name||''} ${x.profiles?.phone||''}`,objet:x.label||x.plan_id})),['created_at','client','objet','amount','method','tx_ref','status'],x=>x.status==='pending'?`<button class="btn sm" onclick="payAct(${x.id},true)">Valider</button> <button class="btn sm danger" onclick="payAct(${x.id},false)">Rejeter</button>`:x.status==='approved'?`<button class="btn sm alt" onclick="invAdmin(${x.id})">Facture (PDF)</button>`:''));
  }else if(tab==='import'){
    set(head+`<div class="card"><h3>Importer les cours du catalogue</h3><p>Sélectionnez d’un coup vos fichiers nommés comme avant (<b>EBTTL 111.pdf</b>, <b>EBGLTCO 211.pdf</b>…). Chaque fichier est rangé à la bonne place du catalogue pour l’année choisie. Astuce : si le nom contient l’année (<b>EBTTL 111 2024-2025.pdf</b>), c’est cette année qui est utilisée.</p><form id="im"><label>Année académique<select id="imy">${YEARS.map(y=>`<option>${y}</option>`).join('')}</select></label><label>Fichiers PDF<input type="file" id="imf" accept=".pdf,application/pdf" multiple required></label><label><span><input type="checkbox" id="imp" checked> Réservé aux abonnés</span></label><button class="btn">Importer</button></form><div id="res" class="small"></div></div>`);
    $('#im').onsubmit=async e=>{e.preventDefault();const prem=$('#imp').checked,out=[],have=new Set((await q(db.from('contents').select('ue_code,annee_academique'))).map(x=>x.annee_academique+'|'+x.ue_code));
      for(const file of $('#imf').files){
        const m=file.name.match(/EB([A-Z]+)[\s_-]*(\d{3})/i),fil=m&&m[1].toUpperCase(),code=m&&m[2];
        const hit=m&&CAT.find(([fs,s,rows])=>fs.includes(fil)&&rows.some(r=>r[1]===code));
        if(!hit){out.push(`✗ ${esc(file.name)} : nom non reconnu`);continue}
        const ym=file.name.match(/(20\d\d)\s*[-_]\s*(20\d\d)/),year=ym?ym[1]+'-'+ym[2]:$('#imy').value;
        if(!YEARS.includes(year)){out.push(`✗ ${esc(file.name)} : année ${year} non prévue`);continue}
        const ec='EC'+fil+code;
        if(have.has(year+'|'+ec)){out.push(`– ${esc(file.name)} : déjà importé`);continue}
        const row=hit[2].find(r=>r[1]===code),path=(prem?'premium/':'free/')+'catalogue/'+year+'/'+fil+'-'+code+'.pdf';
        const u=await db.storage.from('cours').upload(path,file,{upsert:true,contentType:'application/pdf'});
        if(u.error){out.push(`✗ ${esc(file.name)} : ${esc(u.error.message)}`);continue}
        const{error}=await db.from('contents').insert({kind:'pdf',title:row[2],annee_academique:year,filiere:fil,niveau:String(Math.ceil(hit[1]/2)),semestre:'Semestre '+ROM[hit[1]],ue_code:ec,file_path:path,mime_type:'application/pdf',size_bytes:file.size,is_premium:prem});
        out.push(error?`✗ ${esc(file.name)} : ${esc(error.message)}`:`✓ ${esc(file.name)} → ${ec} (${year})`);
        $('#res').innerHTML=out.join('<br>');
      }
      $('#res').innerHTML=out.join('<br>')+'<br><b>Terminé.</b>'};
  }else if(tab==='formulaires'){
    const fr=await q(db.from('forms').select('*').order('id',{ascending:false})),fee=(await q(db.from('settings').select('*').eq('key','fee_repetition')))[0]?.value||'0';
    set(head+`<form id="fe" class="card"><h3>Paiement des cours de répétition</h3><label>Montant en FCFA (0 = pas de paiement)<input name="fee" type="number" min="0" value="${esc(fee)}"></label><button class="btn sm">Enregistrer</button></form>
    <form id="fb" class="card"><h3>Créer un formulaire de formation</h3><p class="small">Il apparaît comme un onglet dans la page Candidature. Les réponses arrivent dans l’onglet Candidatures.</p><div class="fields"><label>Titre<input name="title" required></label><label>Paiement en FCFA (0 = aucun)<input name="payment_amount" type="number" min="0" value="0"></label></div><label>Description<textarea name="description" rows="2"></textarea></label><label>Relier à<select name="space_key"><option value="">Aucun (formulaire général)</option>${window.EFX_SPACE_OPTS||''}</select></label><h4>Champs du formulaire</h4><div id="ff"></div><button type="button" class="btn alt sm" id="adf">Ajouter un champ</button> <button class="btn">Enregistrer le formulaire</button></form>
    ${tbl(fr.map(x=>({...x,etat:x.is_active?'actif':'masqué',champs:(x.fields||[]).length,prix:x.payment_amount})),['id','title','champs','prix','etat'],x=>`<button class="btn sm alt" onclick="toggleHome('forms',${x.id},${!x.is_active})">${x.is_active?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="del('forms',${x.id})">Supprimer</button>`)}`);
    $('#fe').onsubmit=async e=>{e.preventDefault();const{error}=await db.from('settings').upsert({key:'fee_repetition',value:String(Math.max(0,+e.target.fee.value||0))});error?toast(error.message,1):toast('Montant enregistré')};
    let F=[{label:'',type:'text',options:'',required:true}];
    const TY=[['text','Texte court'],['textarea','Texte long'],['select','Liste de choix'],['date','Date'],['number','Nombre'],['tel','Téléphone'],['email','E-mail'],['file','Fichier'],['photo','Photo de portrait']];
    const draw=()=>{$('#ff').innerHTML=F.map((x,i)=>`<div class="card"><div class="fields"><label>Libellé<input data-i="${i}" data-f="label" value="${esc(x.label)}" placeholder="Ex. Nom de l’entreprise"></label><label>Type<select data-i="${i}" data-f="type">${TY.map(([v,t])=>`<option value="${v}" ${v===x.type?'selected':''}>${t}</option>`).join('')}</select></label>${x.type==='select'?`<label>Choix (séparés par des virgules)<input data-i="${i}" data-f="options" value="${esc(x.options)}"></label>`:''}</div><label class="chk"><input type="checkbox" data-i="${i}" data-f="required" ${x.required?'checked':''}><span>Obligatoire</span></label><button type="button" class="btn sm danger" data-del="${i}">Supprimer ce champ</button></div>`).join('')};
    draw();
    $('#ff').oninput=$('#ff').onchange=e=>{const i=e.target.dataset.i;if(i==null)return;const f=e.target.dataset.f;F[i][f]=e.target.type==='checkbox'?e.target.checked:e.target.value;if(f==='type'&&e.type==='change')draw()};
    $('#ff').onclick=e=>{const d=e.target.dataset.del;if(d!=null){F.splice(+d,1);draw()}};
    $('#adf').onclick=()=>{F.push({label:'',type:'text',options:'',required:true});draw()};
    $('#fb').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      const fl_=F.filter(x=>x.label.trim());if(!fl_.length)return toast('Ajoutez au moins un champ avec un libellé',1);
      if(fl_.filter(x=>x.type==='photo').length>1)return toast('Un seul champ « Photo de portrait » est possible',1);
      const fields=fl_.map((x,i)=>({name:(norm(x.label).replace(/[^a-z0-9]+/g,'_').replace(/^_|_$/g,'')||'champ')+'_'+(i+1),label:x.label.trim(),type:x.type,required:!!x.required,options:x.type==='select'?x.options.split(',').map(o=>o.trim()).filter(Boolean):undefined}));
      if(fields.some(x=>x.type==='select'&&!x.options.length))return toast('Indiquez les choix de la liste',1);
      const{error}=await db.from('forms').insert({title:v.title,description:v.description||null,fields,payment_amount:Math.max(0,+v.payment_amount||0),space_key:v.space_key||null});error?toast(error.message,1):(toast('Formulaire créé'),route())};
  }else if(tab==='admins'){
    const rows=((await db.rpc('list_admins')).data||[]).map(x=>({...x,principal:x.email.toLowerCase()===CFG.mail?'oui':''}));
    set(head+`<form id="ad" class="card narrow"><h3>Ajouter un administrateur</h3><p class="small">La personne doit d’abord créer un compte sur le site et confirmer son e-mail. Elle aura les mêmes droits que vous (paiements, candidatures, contenus).</p><input name="email" type="email" autocapitalize="none" autocorrect="off" spellcheck="false" placeholder="E-mail de la personne" required><button class="btn">Ajouter</button></form>`+tbl(rows,['email','created_at','principal'],x=>x.principal||x.user_id===user.id?'':`<button class="btn sm danger" onclick="rmAdmin('${x.user_id}')">Retirer</button>`));
    $('#ad').onsubmit=async e=>{e.preventDefault();const{error}=await db.rpc('add_admin',{p_email:e.target.email.value});error?toast(error.message,1):(toast('Administrateur ajouté'),route())};
  }else if(tab==='projets'){
    const rows=(await q(db.from('projects').select('*').order('id',{ascending:false}))).map(x=>({...x,avancement:x.tasks_done+'/'+x.tasks_total}));
    set(head+'<p class="small">Seul l’administrateur peut supprimer un projet. « Ouvrir » affiche la page complète du projet (tâches, progression, demandes).</p>'+tbl(rows,['id','title','owner_name','status','avancement','created_at'],x=>`<a class="btn sm" href="#/projet/${x.id}">Ouvrir</a> <button class="btn sm danger" onclick="delProject(${x.id})">Supprimer</button>`));
  }else if(tab==='chatbot'){
    const logs=await q(db.from('chat_logs').select('*').order('id',{ascending:false}).limit(300)),fq=await q(db.from('faq').select('*').order('id',{ascending:false}));
    const un=[...new Map(logs.filter(l=>!l.matched).map(l=>[norm(l.question),l])).values()];
    set(head+`<p class="small">EFX répond avec ses connaissances de base, les questions-réponses ci-dessous et une recherche dans le site. Quand il ne sait pas, la question arrive ici : donnez la réponse et il l’apprend aussitôt.</p><h3>Questions sans réponse (${un.length})</h3>`+(un.map(l=>`<form class="card learn"><p><b>${esc(l.question)}</b> <span class="small">${dtt(l.created_at)}</span></p><input type="hidden" name="question" value="${esc(l.question)}"><textarea name="answer" rows="2" placeholder="Votre réponse…" required></textarea><button class="btn sm">Enseigner cette réponse à EFX</button></form>`).join('')||'<p>Aucune pour le moment.</p>')+`<h3>Questions-réponses apprises (${fq.length})</h3>`+tbl(fq,['id','question','answer'],dbtn('faq'))+`<form id="fq2" class="card" style="margin-top:1rem"><h3>Ajouter une question-réponse</h3><label>Question<input name="question" required></label><label>Mots-clés supplémentaires (facultatif)<input name="keywords"></label><label>Réponse<textarea name="answer" rows="3" required></textarea></label><button class="btn">Ajouter</button></form><p class="small">${logs.length} dernières conversations enregistrées.</p>`);
    document.querySelectorAll('.learn').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));
      const r=await db.from('faq').insert({question:v.question,answer:v.answer});if(r.error)return toast(r.error.message,1);
      await db.from('chat_logs').update({matched:true}).eq('question',v.question);toast('EFX a appris cette réponse');route()});
    $('#fq2').onsubmit=async e=>{e.preventDefault();const{error}=await db.from('faq').insert(Object.fromEntries(new FormData(e.target)));error?toast(error.message,1):(toast('Ajouté'),route())};
  }else if(tab==='cours'){
    await loadCatalog(true);
    const have=(await q(db.from('catalog').select('id').limit(1))).length>0;
    if(!have)set(head+'<div class="card"><p>Importez d’abord le catalogue de départ dans l’onglet <a href="#/admin/catalogue">Catalogue</a>, puis revenez ajouter vos cours.</p></div>');
    else{
      const fl=[...new Set(CAT.flatMap(c=>c[0]))];
      set(head+`<form id="ac" class="card"><h3>Ajouter un cours au tableau</h3><p class="small">Le cours apparaît aussitôt dans le tableau de la page Cours, selon l’année, la filière, le niveau, le semestre, le code de l’UE et l’intitulé. Si le code existe déjà pour cette filière, son intitulé est mis à jour.</p><div class="fields"><label>Année académique<select name="annee">${YEARS.map(y=>`<option>${y}</option>`).join('')}</select></label><label>Filière<input name="filiere" list="fl" required placeholder="TTL, GLTCO, AMA…"></label><datalist id="fl">${fl.map(f=>`<option>${f}</option>`).join('')}</datalist><label>Niveau<select name="niveau" id="acn">${[1,2,3,4,5].map(n=>`<option value="${n}">Niveau ${n}</option>`).join('')}</select></label><label>Semestre<select name="semestre" id="acs"></select></label><label>Code UE<input name="ue" required placeholder="UE11"></label><label>Code EC (3 chiffres)<input name="code" required pattern="[0-9]{3}" inputmode="numeric" placeholder="111"></label></div><label>Intitulé du cours<input name="title" required></label><label>Fichier du cours<input type="file" name="file" required></label><label><span><input type="checkbox" name="prem" checked> Réservé aux abonnés</span></label><button class="btn">Ajouter le cours</button></form>`);
      const smf=()=>{const n=+$('#acn').value;$('#acs').innerHTML=[2*n-1,2*n].map(x=>`<option value="${x}">Semestre ${ROM[x]}</option>`).join('')};
      $('#acn').onchange=smf;smf();
      $('#ac').onsubmit=async e=>{e.preventDefault();
        const v=Object.fromEntries(new FormData(e.target)),f=v.filiere.trim().toUpperCase(),sm=+v.semestre,n=+v.niveau,file=v.file,ec='EC'+f+v.code,prem=v.prem==='on',btn=e.target.querySelector('button');
        if(!file||!file.size)return toast('Choisissez le fichier du cours',1);
        btn.disabled=true;
        try{
          const ex=(await q(db.from('catalog').select('id').eq('filiere',f).eq('code',v.code)))[0];
          const row={filiere:f,niveau:n,semestre:sm,ue:v.ue.trim(),code:v.code,title:v.title.trim()};
          const r=ex?await db.from('catalog').update(row).eq('id',ex.id):await db.from('catalog').insert(row);if(r.error)throw r.error;
          const ext=(file.name.split('.').pop()||'pdf').toLowerCase().replace(/[^a-z0-9]/g,''),path=(prem?'premium/':'free/')+'catalogue/'+v.annee+'/'+f+'-'+v.code+'.'+ext;
          const u=await db.storage.from('cours').upload(path,file,{upsert:true});if(u.error)throw u.error;
          await db.from('contents').delete().eq('ue_code',ec).eq('annee_academique',v.annee);
          const c=await db.from('contents').insert({kind:guess(file.name),title:v.title.trim(),filiere:f,niveau:String(n),semestre:'Semestre '+ROM[sm],ue_code:ec,annee_academique:v.annee,file_path:path,mime_type:file.type||null,size_bytes:file.size,is_premium:prem,section:'cours',audience:'etudiant'});
          if(c.error)throw c.error;
          toast('Cours ajouté au tableau ('+ec+', '+v.annee+')');await loadCatalog(true);route();
        }catch(x){toast(x.message||'Échec de l’ajout',1);btn.disabled=false}};
    }
  }else if(tab==='catalogue'){
    await loadCatalog(true);
    const have=(await q(db.from('catalog').select('id').limit(1))).length>0;
    if(!have){
      set(head+'<div class="card"><h3>Catalogue des cours</h3><p>Le catalogue n’est pas encore dans la base. Importez le catalogue de départ (environ 500 lignes) pour pouvoir modifier les intitulés et ajouter des cours.</p><button class="btn" id="seed">Importer le catalogue de départ</button></div>');
      $('#seed').onclick=e=>{e.target.disabled=true;seedCatalog()};
    }else{
      const fl=filsFor(_cn);if(!fl.includes(_cf))_cf=fl[0];
      const rowsHtml=CAT.filter(c=>Math.ceil(c[1]/2)===_cn&&c[0].includes(_cf)).flatMap(([fs,sm,rows])=>rows.map(r=>`<tr><td>${ROM[sm]}</td><td>${esc(r[0])}</td><td>EC${_cf}${r[1]}</td><td><input value="${esc(r[2])}" onchange="catEdit(${r[3]},this.value)" style="min-width:14rem"></td><td><button class="btn sm danger" onclick="catDel(${r[3]})">Supprimer</button></td></tr>`)).join('');
      set(head+`<div class="row"><label>Niveau<select id="cgn">${[1,2,3,4,5].map(n=>`<option value="${n}" ${n===_cn?'selected':''}>Niveau ${n}</option>`).join('')}</select></label><label>Filière<select id="cgf">${fl.map(f=>`<option ${f===_cf?'selected':''}>${f}</option>`).join('')}</select></label></div><p class="small">Vous seul pouvez modifier les intitulés : la modification est enregistrée quand vous quittez la case.</p><div class="tw"><table><tr><th>Sem.</th><th>UE</th><th>EC</th><th>Intitulé</th><th>Action</th></tr>${rowsHtml||'<tr><td colspan="5">Aucun cours.</td></tr>'}</table></div>`);
      $('#cgn').onchange=()=>{_cn=+$('#cgn').value;route()};$('#cgf').onchange=()=>{_cf=$('#cgf').value;route()};
    }
  }else if(tab==='utilisateurs'){
    _users=(await db.rpc('list_users')).data||[];
    const rows=_users.map(x=>({...x,identifiant:String(x.email).endsWith('@'+PSEUDO)?'tél. '+x.phone:x.email,profil:x.statut==='eleve'?`Élève · ${x.categorie||''} ${x.classe||''}`.trim():x.statut==='enseignant'?'Enseignant':`Étudiant · N${x.niveau||'?'} ${x.filiere||''}`.trim(),etat:x.is_suspended?'suspendu':'actif'}));
    set(head+'<div id="detail"></div><p class="small">Profil : changer le statut, la classe, le niveau ou la filière. Mot de passe : donner un mot de passe provisoire (utile aux élèves, qui n’ont pas d’e-mail de récupération). Un compte suspendu est déconnecté et ne peut plus agir ; ses données sont conservées.</p>'+tbl(rows,['full_name','identifiant','profil','created_at','etat'],x=>x.is_adm?'administrateur':`<button class="btn sm alt" onclick="editUser('${x.id}')">Profil</button> <button class="btn sm alt" onclick="resetPw('${x.id}')">Mot de passe</button> <button class="btn sm ${x.is_suspended?'':'danger'}" onclick="suspend('${x.id}',${!x.is_suspended})">${x.is_suspended?'Réactiver':'Suspendre'}</button> <button class="btn sm danger" onclick="adminDeleteUser('${x.id}')">Supprimer le compte</button>`));
  }else if(tab==='niveaux'){
    const rows=await q(db.from('level_requests').select('*,profiles(full_name,phone)').order('id',{ascending:false}));
    set(head+'<p class="small">Consultez le relevé avant de valider. En validant, le niveau (et la filière) de l’étudiant sont mis à jour.</p>'+tbl(rows.map(x=>({...x,etudiant:`${x.profiles?.full_name||''} ${x.profiles?.phone||''}`,passage:`niveau ${x.from_level} vers ${x.to_level}`})),['created_at','etudiant','passage','to_filiere','year','status'],x=>`<button class="btn sm alt" onclick="showReleve('${esc(x.file_path)}')">Voir le relevé</button>${x.status==='pending'?` <button class="btn sm" onclick="decideLevel(${x.id},true)">Valider</button> <button class="btn sm danger" onclick="decideLevel(${x.id},false)">Refuser</button>`:''}`));
  }else if(tab==='messages'){
    const us=((await db.rpc('list_users')).data||[]).filter(u=>!u.is_adm);
    const hist=await q(db.from('notifications').select('*').eq('sender',user.id).order('id',{ascending:false}).limit(40));
    set(head+`<form id="mg" class="card"><h3>Envoyer un message</h3><label>Destinataire<select name="dest"><option value="tous">Tous les utilisateurs</option><option value="etudiant">Tous les étudiants</option><option value="eleve">Tous les élèves</option><option value="enseignant">Tous les enseignants</option><optgroup label="Un utilisateur">${us.map(u=>`<option value="u:${u.id}">${esc(u.full_name||u.email)}${u.phone?' · '+esc(u.phone):''}</option>`).join('')}</optgroup></select></label><label>Titre<input name="title" required></label><label>Message<textarea name="body" rows="3" required></textarea></label><label>Lien (facultatif)<input name="link" placeholder="#/abonnement"></label><button class="btn">Envoyer la notification</button> <button type="button" class="btn alt" id="mgw">Envoyer aussi par WhatsApp</button></form><p class="small">Les utilisateurs reçoivent le message dans leur messagerie (pop-up s’ils sont connectés). WhatsApp s’ouvre avec le message prêt à envoyer.</p><h3>Messages envoyés</h3>${tbl(hist.map(h=>({...h,dest:h.user_id?'1 utilisateur':h.audience})),['created_at','dest','title','body'],dbtn('notifications'))}`);
    $('#mg').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),one=v.dest.startsWith('u:');
      const row={title:v.title,body:v.body,link:v.link||null,sender:user.id,...(one?{user_id:v.dest.slice(2)}:{audience:v.dest})};
      const{error}=await db.from('notifications').insert(row);error?toast(error.message,1):(toast('Message envoyé'),route())};
    $('#mgw').onclick=()=>{const v=Object.fromEntries(new FormData($('#mg')));if(!v.dest.startsWith('u:'))return toast('Choisissez un utilisateur précis pour WhatsApp',1);
      const u=us.find(x=>'u:'+x.id===v.dest),ph=digits(u?.phone);if(!ph)return toast('Cet utilisateur n’a pas de numéro de téléphone',1);
      window.open('https://wa.me/237'+ph+'?text='+encodeURIComponent((v.title||'')+'\n'+(v.body||'')),'_blank','noopener')};
  }else if(tab==='formations'){
    if(_fid)return formationAdmin(head);
    const fr=await q(db.from('forms').select('*').eq('is_formation',true).order('id',{ascending:false}));
    set(head+`<form id="nf" class="card"><h3>Créer une formation</h3><p class="small">Un formulaire d’inscription est créé automatiquement (nom, téléphone, e-mail, photo, motivation). Il apparaît dans Candidature et dans la page Formations.</p><div class="fields"><label>Nom de la formation<input name="title" required></label><label>Durée<input name="duration" placeholder="Ex. 3 mois"></label><label>Début<input name="start_date" type="date"></label><label>Fin<input name="end_date" type="date"></label><label>Frais d’inscription (FCFA, 0 = gratuit)<input name="fee" type="number" min="0" value="0"></label><label>Public visé<select name="audience"><option value="tous">Tous</option><option value="etudiant">Étudiants</option><option value="eleve">Élèves</option></select></label><label>Catégorie<input name="categorie" placeholder="Université, lycée, public…"></label><label>Niveaux (séparés par des virgules)<input name="niveaux" placeholder="Niveau 1, Niveau 2"></label></div><label>Description<textarea name="description" rows="2"></textarea></label><label>Étapes de la formation (une par ligne)<textarea name="steps" rows="4" required placeholder="Étape 1\nÉtape 2"></textarea></label><button class="btn">Créer la formation</button></form>${tbl(fr.map(x=>({...x,etat:x.is_active?'ouverte':'masquée',etapes:(x.steps||[]).length,prix:x.payment_amount})),['id','title','duration','etapes','prix','etat'],x=>`<button class="btn sm" onclick="_fid=${x.id};route()">Gérer</button> <button class="btn sm alt" onclick="setField('forms',${x.id},'is_active',${!x.is_active})">${x.is_active?'Masquer':'Ouvrir'}</button> <button class="btn sm danger" onclick="del('forms',${x.id})">Supprimer</button>`)}`);
    $('#nf').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),steps=v.steps.split('\n').map(x=>x.trim()).filter(Boolean);
      if(!steps.length)return toast('Ajoutez au moins une étape',1);
      const fields=[['nom_complet','Nom complet','text',1],['telephone','Téléphone','tel',1],['email','E-mail','email',0],['photo','Photo de portrait','photo',1],['motivation','Pourquoi cette formation ?','textarea',0]].map(([n,l,t,r],i)=>({name:n+'_'+(i+1),label:l,type:t,required:!!r,options:[]}));
      const{error}=await db.from('forms').insert({title:v.title,description:v.description||null,fields,payment_amount:Math.max(0,+v.fee||0),is_formation:true,duration:v.duration||null,start_date:v.start_date||null,end_date:v.end_date||null,steps,audience:v.audience,categorie:v.categorie||null,niveaux:v.niveaux.split(',').map(x=>x.trim()).filter(Boolean)});
      error?toast(error.message,1):(toast('Formation créée'),route())};
  }else if(tab==='enseignants'){
    const[ts,us,fs]=await Promise.all([db.rpc('list_teachers').then(r=>r.data||[]),db.rpc('list_users').then(r=>r.data||[]),q(db.from('forms').select('id,title').eq('is_formation',true))]);
    const cur=_etid?ts.find(t=>t.user_id===_etid):null;
    set(head+`<form id="te" class="card"><h3>${cur?'Modifier l’enseignant':'Ajouter un enseignant'}</h3>${cur?`<p><b>${esc(cur.full_name)}</b> · ${esc(cur.phone||'')}</p>`:`<label>Utilisateur<select name="uid" required><option value="">Choisir</option>${us.filter(u=>!u.is_adm&&!ts.some(t=>t.user_id===u.id)).map(u=>`<option value="${u.id}">${esc(u.full_name||u.email)}${u.phone?' · '+esc(u.phone):''}</option>`).join('')}</select></label>`}<label>Spécialité<input name="spec" value="${esc(cur?.specialite||'')}"></label><label>Note<input name="note" value="${esc(cur?.note||'')}"></label><label>Formations attribuées (appui long pour en choisir plusieurs)<select name="forms" multiple size="4">${fs.map(f=>`<option value="${f.id}" ${(cur?.forms||[]).includes(f.id)?'selected':''}>${esc(f.title)}</option>`).join('')}</select></label><button class="btn">Enregistrer</button> ${cur?'<button type="button" class="btn alt" onclick="_etid=null;route()">Annuler</button>':''}</form>${tbl(ts.map(t=>({...t,formations:fs.filter(f=>(t.forms||[]).includes(f.id)).map(f=>f.title).join(', ')})),['full_name','email','phone','specialite','formations'],t=>`<button class="btn sm alt" onclick="_etid='${t.user_id}';route()">Modifier</button> <button class="btn sm danger" onclick="rmTeacher('${t.user_id}')">Retirer</button>`)}`);
    $('#te').onsubmit=async e=>{e.preventDefault();const f=e.target,sel=[...f.elements.forms.selectedOptions].map(o=>+o.value),uid=cur?cur.user_id:f.elements.uid.value;
      const{error}=await db.rpc('set_teacher',{p_uid:uid,p_spec:f.elements.spec.value||null,p_note:f.elements.note.value||null,p_forms:sel});error?toast(error.message,1):(toast('Enseignant enregistré'),_etid=null,route())};
  }else if(tab==='primes'){
    const el=await q(db.from('applications').select('user_id,profiles(full_name,phone)').eq('kind','repetition').eq('status','validated'));
    const uniq=[...new Map(el.filter(x=>x.user_id).map(x=>[x.user_id,x])).values()];
    const ps=await q(db.from('prizes').select('*,profiles(full_name,phone)').order('id',{ascending:false}));
    set(head+`<form id="pz" class="card"><h3>Attribuer une prime</h3><p class="small">Réservée aux inscrits aux cours de répétition. La réduction s’applique à leur prochain réabonnement et ils reçoivent une notification signée de votre biométrie.</p><div class="fields"><label>Utilisateur<select name="uid" required><option value="">Choisir</option>${uniq.map(x=>`<option value="${x.user_id}">${esc(x.profiles?.full_name||'')} · ${esc(x.profiles?.phone||'')}</option>`).join('')}</select></label><label>Taux de réduction (%)<input name="rate" type="number" min="1" max="100" required></label><label>Motif<input name="reason" placeholder="Ex. Meilleur élève du mois"></label></div><button class="btn">Attribuer la prime</button></form>${tbl(ps.map(x=>({...x,qui:x.profiles?.full_name||'',etat:x.used_at?'utilisée':'disponible'})),['created_at','qui','rate','reason','etat'],dbtn('prizes'))}`);
    $('#pz').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const{error}=await db.rpc('grant_prize',{p_uid:v.uid,p_rate:+v.rate,p_reason:v.reason||null});error?toast(error.message,1):(toast('Prime attribuée'),route())};
  }else if(tab==='attestations'){
    const aps=await q(db.from('applications').select('id,user_id,data,profiles(full_name,phone)').eq('kind','repetition').eq('status','validated').order('id',{ascending:false}));
    const dn=new Set((await q(db.from('attestations').select('application_id'))).map(a=>a.application_id));
    set(head+`<p class="small">Entrez la moyenne et la période des cours, puis délivrez l’attestation : le bouton de téléchargement apparaît alors chez l’utilisateur.</p>`+(aps.map(a=>`<form class="card att"><b>${esc(a.profiles?.full_name||((a.data.nom||'')+' '+(a.data.prenom||'')))}</b> <span class="small">${esc(a.profiles?.phone||'')}</span>${dn.has(a.id)?' <span class="ok">Attestation délivrée</span>':`<input type="hidden" name="id" value="${a.id}"><div class="fields"><label>Moyenne /20<input name="avg" type="number" step="0.01" min="0" max="20" required></label><label>Début des cours<input name="d1" type="date" required></label><label>Fin des cours<input name="d2" type="date" required></label></div><button class="btn sm">Délivrer l’attestation</button>`}</form>`).join('')||'<p>Aucune inscription validée aux cours de répétition.</p>'));
    document.querySelectorAll('.att').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(f));const{error}=await db.rpc('issue_attestation',{aid:+v.id,p_avg:+v.avg,p_start:v.d1,p_end:v.d2});error?toast(error.message,1):(toast('Attestation délivrée'),route())});
  }else if(tab==='commandes'){
    const rows=await q(db.from('orders').select('*').order('id',{ascending:false}));
    set(head+`<p class="small">Les commandes arrivent aussi dans votre cloche. Validez ou rejetez, puis contactez le client sur WhatsApp.</p>`+tbl(rows.map(x=>({...x,etat:{pending:'en attente',validated:'validée',rejected:'rejetée'}[x.status]})),['created_at','name','phone','title','quantity','details','etat'],x=>`${x.status==='pending'?`<button class="btn sm" onclick="setField('orders',${x.id},'status','validated')">Valider</button> <button class="btn sm danger" onclick="setField('orders',${x.id},'status','rejected')">Rejeter</button> `:''}<a class="btn sm alt" target="_blank" rel="noopener" href="https://wa.me/237${digits(x.phone)}?text=${encodeURIComponent('Bonjour '+x.name+', concernant votre commande « '+x.title+' » sur EFX STUDYPLACE : ')}">WhatsApp</a>`));
  }else if(tab==='contacts'){
    const rows=await q(db.from('contact_links').select('*').order('sort_order').order('id'));
    set(head+`<form id="cl" class="card"><h3>Ajouter un lien ou un contact</h3><p class="small">Ils s’affichent sur la page Contact.</p><div class="fields"><label>Libellé<input name="label" required placeholder="WhatsApp, Facebook, Bureau…"></label><label>Valeur affichée<input name="value" placeholder="+237 6 89 05 43 70"></label><label>Lien (facultatif)<input name="url" placeholder="https://… , tel:+237… ou mailto:…"></label><label>Ordre<input name="sort_order" type="number" value="0"></label></div><button class="btn">Ajouter</button></form>${tbl(rows,['label','value','url','sort_order'],dbtn('contact_links'))}`);
    $('#cl').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
      const{error}=await db.from('contact_links').insert({label:v.label.trim(),value:v.value||null,url:safeL(v.url)||null,sort_order:+v.sort_order||0});error?toast(error.message,1):(toast('Ajouté'),route())};
  }else if(tab==='tarifs'){
    const rows=await q(db.from('repetition_plans').select('*').order('id',{ascending:false}));
    const opts=[...Object.entries(CLASSES).flatMap(([c,l])=>l.map(x=>[x,(c==='lycee'?'Lycée':'Primaire')+' : '+x])),...[1,2,3,4,5].map(n=>['N'+n,'Étudiants : niveau '+n])];
    set(head+`<form id="tp" class="card"><h3>Ajouter un tarif de cours de répétition</h3><p class="small">L’utilisateur ne voit que les formules qui correspondent à son profil, sa catégorie et son niveau. S’il n’y en a aucune, le tarif unique habituel s’applique.</p><div class="fields"><label>Nom de la formule<input name="label" required placeholder="Ex. Répétition mensuelle collège"></label><label>Prix (FCFA)<input name="price" type="number" min="0" required></label><label>Profil<select name="statut"><option value="tous">Tous</option><option value="eleve">Élèves</option><option value="etudiant">Étudiants</option></select></label><label>Catégorie<select name="categorie"><option value="">Toutes</option><option value="lycee">Lycée</option><option value="primaire">Primaire</option><option value="universite">Université</option></select></label></div><label>Niveaux ou classes concernés (vide = tous ; appui long pour en choisir plusieurs)<select name="levels" multiple size="6">${opts.map(([v,l])=>`<option value="${v}">${l}</option>`).join('')}</select></label><button class="btn">Ajouter le tarif</button></form>${tbl(rows.map(x=>({...x,niveaux:(x.levels||[]).join(', ')||'tous',etat:x.is_active?'actif':'masqué'})),['label','statut','categorie','niveaux','price','etat'],x=>`<button class="btn sm alt" onclick="setField('repetition_plans',${x.id},'is_active',${!x.is_active})">${x.is_active?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="del('repetition_plans',${x.id})">Supprimer</button>`)}`);
    $('#tp').onsubmit=async e=>{e.preventDefault();const f=e.target.elements,lv=[...f.levels.selectedOptions].map(o=>o.value);
      const{error}=await db.from('repetition_plans').insert({label:f.label.value.trim(),price:+f.price.value,statut:f.statut.value,categorie:f.categorie.value||null,levels:lv});error?toast(error.message,1):(toast('Tarif ajouté'),route())};
  }else if(tab==='reglages'){
    const on=await concoursOn(true);
    set(head+`<div class="card"><h3>Concours de l’ESTLC</h3><p>Le concours est actuellement <b>${on?'visible':'masqué'}</b> pour les utilisateurs (onglet de la page Candidature, carte de l’accueil et modalités).</p><button class="btn" id="tc">${on?'Masquer le concours':'Afficher le concours'}</button></div>`);
    $('#tc').onclick=async()=>{const{error}=await db.from('settings').upsert({key:'concours_visible',value:on?'0':'1'});error?toast(error.message,1):(_concAt=0,toast(on?'Concours masqué':'Concours affiché'),route())};
  }else if(tab==='etablissements'){
    if(_eid)return etabAdmin(head);
    const rows=await q(db.from('establishments').select('*').order('sort_order').order('id',{ascending:false}));
    set(head+`<form id="et" class="card"><h3>Ajouter un établissement</h3><p class="small">Il apparaît dans la page Établissements, avec ses activités, ses contacts et sa vidéo de présentation.</p><div class="fields"><label>Nom<input name="name" required></label><label>Type<select name="kind">${ETAB_KINDS.map(k=>`<option>${k}</option>`).join('')}</select></label><label>Adresse<input name="address"></label><label>Téléphone (WhatsApp si possible)<input name="phone" type="tel"></label><label>E-mail<input name="email" type="email"></label><label>Site web<input name="website" type="url" placeholder="https://…"></label><label>Logo (facultatif)<input type="file" name="logo" accept="image/*"></label><label>Image de couverture (facultatif)<input type="file" name="cover" accept="image/*"></label><label>Vidéo de présentation (YouTube ou .mp4)<input name="video_url" type="url"></label><label>Ordre d’affichage<input name="sort_order" type="number" value="0"></label></div><label>Présentation<textarea name="description" rows="4"></textarea></label><button class="btn">Ajouter l’établissement</button></form>${tbl(rows.map(x=>({...x,etat:x.is_active?'affiché':'masqué'})),['name','kind','phone','etat'],x=>`<button class="btn sm" onclick="_eid=${x.id};route()">Activités</button> <button class="btn sm alt" onclick="setField('establishments',${x.id},'is_active',${!x.is_active})">${x.is_active?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="del('establishments',${x.id})">Supprimer</button>`)}`);
    $('#et').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));
      try{const lg=v.logo&&v.logo.size?await upImg(v.logo,'etab'):null,cv=v.cover&&v.cover.size?await upImg(v.cover,'etab'):null;
        const{error}=await db.from('establishments').insert({name:v.name.trim(),kind:v.kind,address:v.address||null,phone:v.phone||null,email:v.email||null,website:safeL(v.website)||null,video_url:(v.video_url||'').trim()||null,description:v.description||null,logo_path:lg,cover_path:cv,sort_order:+v.sort_order||0});
        if(error)throw error;toast('Établissement ajouté');route()}catch(x){toast(x.message||'Échec',1)}};
  }else if(tab==='abonnes'){
    const rows=(await q(db.from('subscriptions').select('*,profiles(full_name,phone)').order('ends_at',{ascending:false}))).map(x=>({...x,client:`${x.profiles?.full_name||''} ${x.profiles?.phone||''}`,etat:new Date(x.ends_at)>new Date()?'actif':'expiré'}));
    set(head+tbl(rows,['client','plan_id','starts_at','ends_at','etat']));
  }else{
    _apps=await q(db.from('applications').select('*').order('id',{ascending:false}));
    const rows=_apps.map(x=>({id:x.id,created_at:x.created_at,type:x.form_title||x.kind,nom:`${x.data.nom||''} ${x.data.prenom||''}`.trim()||x.data.full_name||'',telephone:x.data.telephone,email:x.data.email,montant:x.amount||'',statut:{pending:'en attente',validated:'validée',rejected:'rejetée'}[x.status]}));
    set(head+`<div id="detail"></div><button class="btn alt sm" id="ex">Exporter tout en CSV</button>`+tbl(rows,['created_at','type','nom','telephone','email','montant','statut'],x=>{const a=_apps.find(z=>z.id===x.id);return `<button class="btn sm alt" onclick="showApp(${x.id})">Détails</button>${a.status!=='validated'?` <button class="btn sm" onclick="decideApp(${x.id},'validated')">Valider</button>`:` <button class="btn sm alt" onclick="ficheAdmin(${x.id})">Fiche (PDF)</button>`}${a.status==='pending'?` <button class="btn sm danger" onclick="decideApp(${x.id},'rejected')">Rejeter</button>`:''} <button class="btn sm danger" onclick="del('applications',${x.id})">Supprimer</button>`}));
    $('#ex').onclick=()=>csv(_apps.map(x=>({id:x.id,date:x.created_at,type:x.kind,statut:x.status,...x.data})));
  }
};
async function toggleHome(t,id,v){const{error}=await db.from(t).update({is_active:v}).eq('id',id);error?toast(error.message,1):route()}
async function delHome(t,id){if(!confirm('Supprimer définitivement cet élément ?'))return;const r=(_home[t]||[]).find(x=>x.id===id);
  if(r&&r.image_path)await db.storage.from('site').remove([r.image_path]);const{error}=await db.from(t).delete().eq('id',id);error?toast(error.message,1):route()}
async function catEdit(id,v){if(!v.trim())return;const{error}=await db.from('catalog').update({title:v.trim()}).eq('id',id);error?toast(error.message,1):toast('Intitulé modifié')}
async function catDel(id){if(!confirm('Retirer ce cours du tableau ? Les fichiers déjà ajoutés restent dans la base.'))return;const{error}=await db.from('catalog').delete().eq('id',id);error?toast(error.message,1):(await loadCatalog(true),route())}
async function seedCatalog(){
  const rows=CAT0.flatMap(([fs,sm,rs])=>fs.flatMap(f=>rs.map(r=>({filiere:f,niveau:Math.ceil(sm/2),semestre:sm,ue:r[0],code:r[1],title:r[2]}))));
  for(let i=0;i<rows.length;i+=200){const{error}=await db.from('catalog').insert(rows.slice(i,i+200));if(error)return toast(error.message,1)}
  toast('Catalogue importé ('+rows.length+' cours)');await loadCatalog(true);route();
}
function editUser(id){
  const u=_users.find(x=>x.id===id),f=$('#detail');
  f.innerHTML=`<form id="eu" class="card"><h3>Profil de ${esc(u.full_name)}</h3><div class="fields"><label>Statut<select name="statut"><option value="etudiant">Étudiant</option><option value="eleve">Élève</option><option value="enseignant">Enseignant</option></select></label><label>Catégorie<select name="categorie"><option value="">—</option><option value="universite">Université</option><option value="lycee">Lycée</option><option value="primaire">Primaire</option></select></label><label>Classe (élèves)<input name="classe" placeholder="6e, Terminale, CM2…"></label><label>Niveau (étudiants)<select name="niveau"><option value="">—</option>${[1,2,3,4,5].map(n=>`<option value="${n}">${n}</option>`).join('')}</select></label><label>Filière (étudiants)<input name="filiere" placeholder="TTL, GLTCO, AMA…"></label></div><button class="btn">Enregistrer</button></form>`;
  const F=$('#eu');F.statut.value=u.statut||'etudiant';F.categorie.value=u.categorie||'';F.classe.value=u.classe||'';F.niveau.value=u.niveau||'';F.filiere.value=u.filiere||'';
  F.onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(F));
    const{error}=await db.rpc('admin_set_profile',{p_uid:id,p_statut:v.statut,p_categorie:v.categorie,p_classe:v.classe.trim(),p_niveau:v.niveau?+v.niveau:null,p_filiere:v.filiere.trim().toUpperCase()});
    error?toast(error.message,1):(toast('Profil modifié'),route())};
  f.scrollIntoView({behavior:'smooth'});
}
async function resetPw(id){
  const pw=prompt('Nouveau mot de passe provisoire (8 caractères minimum). Communiquez-le ensuite à la personne :');if(!pw)return;
  const{error}=await db.rpc('admin_reset_password',{p_uid:id,p_password:pw});error?toast(error.message,1):toast('Mot de passe modifié. Communiquez-le à l’utilisateur.');
}
async function suspend(id,on){if(!confirm(on?'Suspendre ce compte ? L’utilisateur sera déconnecté et ne pourra plus agir sur le site.':'Réactiver ce compte ?'))return;const{error}=await db.rpc('set_suspended',{p_uid:id,p_on:on});error?toast(error.message,1):(toast(on?'Compte suspendu':'Compte réactivé'),route())}
async function showReleve(p){const r=await db.storage.from('docs').createSignedUrl(p,3600);r.error?toast('Relevé indisponible',1):window.open(r.data.signedUrl,'_blank','noopener')}
async function decideLevel(id,ok_){const{error}=await db.rpc('decide_level',{rid:id,accept:ok_});error?toast(error.message,1):(toast(ok_?'Passage validé':'Demande refusée'),route())}
async function rmAdmin(id){if(!confirm('Retirer les droits d’administrateur à ce compte ?'))return;const{error}=await db.rpc('remove_admin',{p_user:id});error?toast(error.message,1):(toast('Administrateur retiré'),route())}
async function showApp(id){
  const a=_apps.find(x=>x.id===id);
  const rows=await Promise.all(Object.entries(a.data).filter(([k])=>!k.startsWith('_')).map(async([k,v])=>{
    if(/_file$/.test(k)){const r=await db.storage.from('docs').createSignedUrl(v,3600);v=r.data?`<a target="_blank" rel="noopener" href="${r.data.signedUrl}">Ouvrir le fichier</a>`:'(indisponible)'}else v=esc(v);
    return `<tr><th>${esc((a.data._labels||{})[k]||LBL[k]||k)}</th><td>${v}</td></tr>`}));
  $('#detail').innerHTML=`<div class="card"><h3>Candidature n° ${id} (${esc(a.kind)})</h3><div class="tw"><table>${rows.join('')}</table></div></div>`;
  $('#detail').scrollIntoView({behavior:'smooth'});
}

// ---------- Assistant EFX ----------
const KB=[
['abonnement abonner prix tarif tarifs mensuel trimestriel semestriel annuel cout formule formules',`Étudiants : ${PLANS.map(p=>p.label+' '+fmt(p.price)).join(', ')}. Élèves : ${PLANS_ELEVE.map(p=>p.label+' '+fmt(p.price)).join(', ')}. <a href="#/abonnement">Voir les abonnements</a>`],
['payer paiement paye mtn orange mobile money reference valider validation',`Pour payer : envoyez le montant par MTN Mobile Money au ${CFG.mtn} ou par Orange Money au ${CFG.om}, puis saisissez la référence reçue par SMS sur la page <a href="#/abonnement">Abonnement</a>. L’administrateur vérifie et active votre accès.`],
['inscription inscrire compte creer connexion connecter mot passe',`Créez votre compte depuis <a href="#/connexion">Se connecter</a> (nom, téléphone, photo, e-mail, mot de passe), puis confirmez votre e-mail.`],
['cours pdf annee academique filiere niveau semestre ue',`Rendez-vous sur <a href="#/cours">Cours</a> : choisissez l’année académique, le niveau et la filière. Vous pouvez aussi utiliser <a href="#/recherche">la recherche</a>.`],
['telecharger telechargement download document fichier',`Chaque document a un bouton Ouvrir et un bouton Télécharger. Les documents réservés aux abonnés demandent un <a href="#/abonnement">abonnement actif</a>.`],
['application installer installation ecran accueil raccourci telephone',`Une fois votre abonnement actif, le lien « Télécharger l’application » apparaît dans le menu : il ajoute un raccourci sur l’écran d’accueil de votre téléphone.`],
['concours estlc candidature dossier pieces',`Le formulaire de candidature au concours de l’ESTLC est sur la page <a href="#/candidature/concours">Candidature</a>. Les modalités sont sur <a href="#/modalites">Modalités d’accès</a>.`],
['repetition remise niveau soutien',`Pour les cours de répétition, remplissez <a href="#/candidature/repetition">ce formulaire</a> avec votre CNI et votre portrait. Nous vous contactons ensuite.`],
['projet projets suivi rejoindre feuille route taches',`Sur <a href="#/projets">Projets</a>, vous pouvez soumettre un projet (feuille de route et tâches) ou demander à rejoindre celui d’un autre membre. Le projet est terminé quand toutes ses tâches sont terminées.`],
['culture livre livres roman romans epreuve epreuves video videos educatives',`Livres, romans, vidéos éducatives et épreuves sont sur la page <a href="#/culture">Culture</a>, à consulter et à télécharger.`],
['contact contacter joindre email telephone adresse ambam ecrire',`Écrivez-nous à <a href="mailto:${CFG.mail}">${CFG.mail}</a> ou appelez le 689054370 / 678166542 / 693020377. Adresse : Ambam, Ebolowa, Sud-Cameroun.`],
['service services bureautique infographie programmation patisserie restauration telecom',`Retrouvez tous nos services sur <a href="#/services">Produits et services</a>.`],
['recherche rechercher chercher trouver',`Utilisez <a href="#/recherche">la recherche</a> pour trouver un cours, une année, un document, un projet ou un service.`]];
const KC=[
['theoreme pythagore triangle rectangle hypotenuse','Théorème de Pythagore : dans un triangle rectangle, le carré de l’hypoténuse est égal à la somme des carrés des deux autres côtés : a² + b² = c².'],
['theoreme thales proportionnelles paralleles','Théorème de Thalès : dans un triangle, si une droite parallèle à un côté coupe les deux autres, les longueurs sont proportionnelles : AM/AB = AN/AC = MN/BC.'],
['aire perimetre cercle disque circonference rayon','Disque de rayon r : aire = π × r², circonférence = 2 × π × r.'],
['valeur pi nombre pi','π (pi) vaut environ 3,14159265. C’est le rapport entre la circonférence d’un cercle et son diamètre.'],
['vitesse lumiere celerite','La lumière se propage à environ 299 792 km/s (299 792 458 m/s dans le vide).'],
['gravite pesanteur intensite acceleration terre','Sur Terre, l’accélération de la pesanteur est d’environ 9,81 m/s².'],
['loi ohm tension resistance intensite','Loi d’Ohm : U = R × I (tension en volts, résistance en ohms, intensité en ampères).'],
['loi newton force masse acceleration deuxieme','Deuxième loi de Newton : F = m × a (force en newtons, masse en kg, accélération en m/s²).'],
['formule vitesse distance temps vitesse moyenne','Vitesse moyenne : v = d / t (distance divisée par le temps).'],
['energie cinetique formule','Énergie cinétique : Ec = ½ × m × v².'],
['planetes systeme solaire','Le système solaire compte 8 planètes : Mercure, Vénus, la Terre, Mars, Jupiter, Saturne, Uranus et Neptune.'],
['ebullition eau temperature congelation','À pression normale, l’eau bout à 100 °C et gèle à 0 °C.'],
['chiffres romains nombres romains','I = 1, V = 5, X = 10, L = 50, C = 100, D = 500, M = 1000.'],
['afrique nombre pays africains','L’Afrique compte 54 pays reconnus par l’ONU.'],
['cameroun langues officielles langue officielle','Le Cameroun a deux langues officielles : le français et l’anglais.'],
['cameroun devise nationale','La devise du Cameroun est « Paix – Travail – Patrie ».'],
['cameroun independance reunification fete nationale 20 mai','Le Cameroun français est devenu indépendant le 1er janvier 1960 ; la réunification avec le Cameroun méridional date du 1er octobre 1961. La fête nationale est le 20 mai (unification de 1972).'],
['cameroun monnaie franc cfa xaf','La monnaie du Cameroun est le franc CFA (XAF). 1 euro = 655,957 FCFA (parité fixe).'],
['regions cameroun liste chefs lieux','Les 10 régions du Cameroun et leurs chefs-lieux : Adamaoua (Ngaoundéré), Centre (Yaoundé), Est (Bertoua), Extrême-Nord (Maroua), Littoral (Douala), Nord (Garoua), Nord-Ouest (Bamenda), Ouest (Bafoussam), Sud (Ebolowa), Sud-Ouest (Buea).'],
['logistique definition','La logistique regroupe les activités qui organisent les flux de marchandises, d’informations et de ressources, de l’approvisionnement jusqu’à la livraison au client.'],
['incoterms definition','Les Incoterms sont des règles internationales de la CCI qui répartissent coûts, risques et responsabilités entre vendeur et acheteur (par exemple EXW, FCA, FOB, CIF, DAP, DDP).'],
['supply chain chaine logistique definition','La supply chain (chaîne logistique) est l’ensemble des étapes qui mènent un produit du fournisseur au client : approvisionnement, production, stockage, transport et distribution.'],
['transport multimodal intermodal definition','Le transport multimodal utilise plusieurs modes de transport (route, rail, mer, air) pour un même envoi, sous un seul contrat.']];
const CAPS=`Cameroun:Yaoundé;Afrique du Sud:Pretoria (capitale administrative ; Le Cap : législative ; Bloemfontein : judiciaire);Algérie:Alger;Angola:Luanda;Bénin:Porto-Novo (siège du gouvernement : Cotonou);Botswana:Gaborone;Burkina Faso:Ouagadougou;Burundi:Gitega (capitale économique : Bujumbura);Cap-Vert:Praia;République centrafricaine:Bangui;Comores:Moroni;République du Congo:Brazzaville;République démocratique du Congo:Kinshasa;Côte d’Ivoire:Yamoussoukro (capitale économique : Abidjan);Djibouti:Djibouti;Égypte:Le Caire;Érythrée:Asmara;Eswatini:Mbabane;Éthiopie:Addis-Abeba;Gabon:Libreville;Gambie:Banjul;Ghana:Accra;Guinée:Conakry;Guinée-Bissau:Bissau;Guinée équatoriale:Malabo;Kenya:Nairobi;Lesotho:Maseru;Liberia:Monrovia;Libye:Tripoli;Madagascar:Antananarivo;Malawi:Lilongwe;Mali:Bamako;Maroc:Rabat;Maurice:Port-Louis;Mauritanie:Nouakchott;Mozambique:Maputo;Namibie:Windhoek;Niger:Niamey;Nigeria:Abuja;Ouganda:Kampala;Rwanda:Kigali;Sao Tomé-et-Principe:São Tomé;Sénégal:Dakar;Seychelles:Victoria;Sierra Leone:Freetown;Somalie:Mogadiscio;Soudan:Khartoum;Soudan du Sud:Djouba;Tanzanie:Dodoma;Tchad:N’Djaména;Togo:Lomé;Tunisie:Tunis;Zambie:Lusaka;Zimbabwe:Harare;France:Paris;Allemagne:Berlin;Italie:Rome;Espagne:Madrid;Portugal:Lisbonne;Royaume-Uni:Londres;Belgique:Bruxelles;Suisse:Berne;Pays-Bas:Amsterdam;Russie:Moscou;Chine:Pékin;Japon:Tokyo;Inde:New Delhi;États-Unis:Washington;Canada:Ottawa;Brésil:Brasilia;Argentine:Buenos Aires;Mexique:Mexico;Australie:Canberra;Turquie:Ankara;Arabie saoudite:Riyad;Corée du Sud:Séoul;Grèce:Athènes;Suède:Stockholm;Norvège:Oslo;Pologne:Varsovie;Ukraine:Kiev;Irlande:Dublin;Autriche:Vienne;Haïti:Port-au-Prince;Liban:Beyrouth`.split(';').map(x=>{const i=x.indexOf(':');return[x.slice(0,i),x.slice(i+1)]});
const CALIAS={'rdc':'République démocratique du Congo','congo kinshasa':'République démocratique du Congo','congo brazzaville':'République du Congo','congo':'République du Congo','centrafrique':'République centrafricaine','usa':'États-Unis','etats unis':'États-Unis','royaume uni':'Royaume-Uni','angleterre':'Royaume-Uni','cote d ivoire':'Côte d’Ivoire','tchad':'Tchad'};
const REG={'adamaoua':'Ngaoundéré','centre':'Yaoundé','est':'Bertoua','extreme nord':'Maroua','littoral':'Douala','nord':'Garoua','nord ouest':'Bamenda','ouest':'Bafoussam','sud':'Ebolowa','sud ouest':'Buea'};
const nz=t=>norm(t).replace(/[^a-z0-9 ]+/g,' ').replace(/\s+/g,' ').trim();
function capital(n){
  if(/chef lieu/.test(n)){
    const names=Object.keys(REG).sort((a,b)=>b.length-a.length),m=n.match(new RegExp('(?:region|de|du|d|l)\\s+(?:de la |de l |du |d |l |la )?('+names.join('|')+')\\b'));
    if(m)return `Le chef-lieu de la région ${m[1].replace(/\b\w/g,c=>c.toUpperCase())} (Cameroun) est <b>${REG[m[1]]}</b>.`;
    return null;
  }
  if(!/capitale/.test(n))return null;
  const h=' '+n+' ',L=[...CAPS.map(([c,k])=>[nz(c),c,k]),...Object.entries(CALIAS).map(([a,c])=>[a,c,(CAPS.find(x=>x[0]===c)||[])[1]])].filter(x=>x[2]).sort((a,b)=>b[0].length-a[0].length);
  const e=L.find(x=>h.includes(' '+x[0]+' '));
  return e?`${esc(e[1])} : la capitale est <b>${esc(e[2])}</b>.`:null;
}
const KBEN=[
['subscription subscribe price prices cost monthly quarterly yearly plan plans pricing',`Students: ${PLANS.map(p=>tr(p.label)+' '+fmt(p.price)).join(', ')}. Pupils: ${PLANS_ELEVE.map(p=>tr(p.label)+' '+fmt(p.price)).join(', ')}. <a href="#/abonnement">See subscriptions</a>`],
['pay payment paying mtn orange mobile money reference validate',`To pay: send the amount by MTN Mobile Money to ${CFG.mtn} or by Orange Money to ${CFG.om}, then enter the reference received by SMS on the <a href="#/abonnement">Subscription</a> page. The administrator checks it and activates your access.`],
['register registration sign account create login log password',`Create your account from <a href="#/inscription">Create an account</a>, then log in from <a href="#/connexion">Log in</a>.`],
['course courses pdf academic year track level semester unit',`Go to <a href="#/cours">Courses</a>: choose the academic year, level and track. You can also use <a href="#/recherche">the search</a>.`],
['download downloading file files document documents',`Each document has an Open button and a Download button. You can download the courses of your own level and track; premium documents require an <a href="#/abonnement">active subscription</a>.`],
['app install installation home screen shortcut phone',`Once your subscription is active, the “Download the app” link appears in the menu: it adds a shortcut to your phone’s home screen.`],
['exam entrance estlc application file',`The ESTLC entrance exam application form is on the <a href="#/candidature/concours">Application</a> page. The terms are on <a href="#/modalites">How to access</a>.`],
['tutoring repetition catch-up remedial classes',`For tutoring classes, fill in <a href="#/candidature/repetition">this form</a> with your ID card and portrait. We will contact you afterwards.`],
['project projects follow join roadmap tasks',`On <a href="#/projets">Projects</a> you can submit a project (roadmap and tasks) or ask to join another member’s project. A project is completed when all its tasks are completed.`],
['culture book books novel novels exam exams video videos educational',`Books, novels, educational videos and past exams are on the <a href="#/culture">Culture</a> page, to read and download.`],
['contact reach email phone address ambam write',`Write to us at <a href="mailto:${CFG.mail}">${CFG.mail}</a> or call 689054370 / 678166542 / 693020377. Address: Ambam, Ebolowa, South Cameroon.`],
['service services office graphic design programming pastry catering telecom',`Find all our services on <a href="#/services">Products and services</a>.`],
['search searching look find',`Use <a href="#/recherche">the search</a> to find a course, a year, a document, a project or a service.`]];
const KBX=(LANG==='en'?KBEN:[...KB,...KC]).map(([k,a])=>({k:toks(k),a}));
let _faq=[],_botInit=false;
function match(qs){
  const T=toks(qs);if(!T.length)return null;let best=null,bm=0;
  for(const e of[...KBX,..._faq.map(f=>({k:toks(f.question+' '+(f.keywords||'')),a:esc(f.answer)}))]){
    const m=T.filter(t=>e.k.some(w=>w===t||(w.length>3&&t.length>3&&(w.startsWith(t)||t.startsWith(w))))).length;
    if((m>=2||(m===1&&T.length===1))&&m>bm){bm=m;best=e}
  }
  return best;
}
function addMsg(c,h){const m=$('#em'),d=document.createElement('div');d.className='mb '+c;d.innerHTML=h;m.appendChild(d);m.scrollTop=m.scrollHeight;return d}
async function botInit(){_botInit=true;if(!db)return;try{_faq=await q(db.from('faq').select('*'));await loadAll()}catch(x){}}
const fnum=r=>Number(r).toLocaleString(LOC,{maximumFractionDigits:6});
function small(n){
  if(LANG==='en'){
    if(/^(hello|hi|hey|good (morning|afternoon|evening))\b/.test(n)&&n.split(' ').length<=4)return 'Hello! I am EFX. Ask me a question about courses, subscriptions, projects, or even general knowledge.';
    if(/^(thanks|thank you)/.test(n))return 'You are welcome! Feel free to ask another question.';
    if(/\b(bye|goodbye|see you)\b/.test(n))return 'See you soon on EFX STUDYPLACE!';
    if(/(who are you|your name|introduce yourself)/.test(n))return 'I am EFX, the assistant of EFX STUDYPLACE. I know the site, some general knowledge, and I can search Wikipedia.';
    if(/(what can you do|^help$)/.test(n))return 'I can guide you around the site (courses, subscriptions, projects, culture), look for a document, calculate (e.g. “15 x 12”, “20% of 150”), convert units and answer general knowledge questions.';
    if(/(how are you)/.test(n))return 'Very well, thank you! And you? What can I do for you?';
  }
  if(/^(bonjour|bonsoir|salut|hello|coucou)\b/.test(n)&&n.split(' ').length<=4)return 'Bonjour ! Je suis EFX. Posez-moi une question sur les cours, les abonnements, les projets, ou même de culture générale.';
  if(/^(merci|je vous remercie|thanks)/.test(n))return 'Avec plaisir ! N’hésitez pas si vous avez une autre question.';
  if(/\b(au revoir|a bientot|bye|bonne journee|bonne soiree)\b/.test(n))return 'À bientôt sur EFX STUDYPLACE !';
  if(/(qui es tu|tu es qui|comment t appelles|ton nom|presente toi)/.test(n))return 'Je m’appelle EFX, l’assistant d’EFX STUDYPLACE. Je connais le site, quelques notions de culture générale, et je peux chercher sur Wikipédia.';
  if(/(que sais tu|que peux tu|tu peux faire|^aide$|^help$|capacites)/.test(n))return 'Je peux : vous guider dans le site (cours, abonnements, projets, culture), chercher un document, calculer (ex. « 15 x 12 », « 20% de 150 »), convertir (« 5 km en m », « 100 euros en fcfa »), donner des capitales, des formules et des définitions, et chercher sur Wikipédia.';
  if(/(ca va|comment vas tu|comment allez vous)/.test(n))return 'Très bien, merci ! Et vous ? Que puis-je faire pour vous ?';
  return null;
}
function calc(qs){
  let t=qs.toLowerCase().replace(/combien (font|fait|vaut|est)|what is|what's|calculate|compute|result of|calcule[rz]?|calcul|r[ée]sultat de|=|\?/g,' ').trim();
  let m=t.match(/^(\d+(?:[.,]\d+)?)\s*%\s*(?:de|of)\s*(\d+(?:[.,]\d+)?)$/);
  if(m)return `${m[1]} % ${LANG==='en'?'of':'de'} ${m[2]} = <b>${fnum(+m[1].replace(',','.')*+m[2].replace(',','.')/100)}</b>`;
  m=t.match(/^(?:racine(?: carr[ée]e)? de|square root of) (\d+(?:[.,]\d+)?)$/);
  if(m)return `√${m[1]} = <b>${fnum(Math.sqrt(+m[1].replace(',','.')))}</b>`;
  t=t.replace(/×/g,'*').replace(/(?<=\d)\s*x\s*(?=\d)/g,'*').replace(/\b(?:fois|times)\b/g,'*').replace(/÷|\bdivis[ée] par\b|\bdivided by\b/g,'/').replace(/\bplus\b/g,'+').replace(/\b(?:moins|minus)\b/g,'-').replace(/\^/g,'**').replace(/,/g,'.');
  if(!/^[\d\s+\-*/().]+$/.test(t)||!/\d\s*[-+*/]+\s*[\d(]/.test(t)||t.length>80)return null;
  try{const r=Function('"use strict";return ('+t+')')();if(!isFinite(r))return null;return `${esc(t.replace(/\*\*/g,'^').replace(/\*/g,' × ').replace(/\s+/g,' ').trim())} = <b>${fnum(r)}</b>`}catch(e){return null}
}
const UN={l:{km:1000,kilometre:1000,kilometres:1000,m:1,metre:1,metres:1,cm:.01,centimetre:.01,centimetres:.01,mm:.001,millimetre:.001,millimetres:.001,mile:1609.344,miles:1609.344,pied:.3048,pieds:.3048,pouce:.0254,pouces:.0254},
 w:{kg:1,kilo:1,kilos:1,kilogramme:1,kilogrammes:1,g:.001,gramme:.001,grammes:.001,t:1000,tonne:1000,tonnes:1000,lb:.45359237,livre:.45359237,livres:.45359237},
 v:{l:1,litre:1,litres:1,ml:.001,millilitre:.001,millilitres:.001,cl:.01,centilitre:.01,centilitres:.01,gallon:3.785411784,gallons:3.785411784}};
const TMP={c:'c',celsius:'c',f:'f',fahrenheit:'f',k:'k',kelvin:'k'},EURU=['eur','euro','euros'],XAFU=['fcfa','xaf','cfa','francs','franc'];
function conv(n){
  const m=n.match(/(\d+(?: \d+)?(?: \d+)?)\s*(?:degres? )?([a-z0-9]+)\s+(?:en|vers|to)\s+(?:degres? )?([a-z0-9]+)/);
  if(!m)return null;
  const v=+m[1].replace(/ /g,''),a=m[2],b=m[3];
  if(TMP[a]&&TMP[b]){const c=TMP[a]==='c'?v:TMP[a]==='f'?(v-32)*5/9:v-273.15,r=TMP[b]==='c'?c:TMP[b]==='f'?c*9/5+32:c+273.15;return `${fnum(v)} °${TMP[a].toUpperCase()} = <b>${fnum(r)} °${TMP[b].toUpperCase()}</b>`}
  if(EURU.includes(a)&&XAFU.includes(b))return `${fnum(v)} € = <b>${fnum(v*655.957)} FCFA</b> ${LANG==='en'?'(fixed parity: 1 € = 655.957 FCFA)':'(parité fixe : 1 € = 655,957 FCFA)'}`;
  if(XAFU.includes(a)&&EURU.includes(b))return `${fnum(v)} FCFA = <b>${fnum(v/655.957)} €</b> ${LANG==='en'?'(fixed parity: 1 € = 655.957 FCFA)':'(parité fixe : 1 € = 655,957 FCFA)'}`;
  for(const k of['l','w','v'])if(UN[k][a]&&UN[k][b])return `${fnum(v)} ${a} = <b>${fnum(v*UN[k][a]/UN[k][b])} ${b}</b>`;
  return null;
}
function dateq(n){
  const en=LANG==='en';
  if(!(en?/(what time|what date|what day|today s date|current time|what year)/:/(quelle date|quel jour|date d aujourd|jour sommes nous|on est quel jour|quelle heure|heure actuelle|quelle annee)/).test(n))return null;
  const d=new Date(),dd=d.toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long',year:'numeric'}),hh=d.toLocaleTimeString(LOC,{hour:'2-digit',minute:'2-digit'});
  return en?`Today is <b>${dd}</b>, it is ${hh} (your device’s time).`:`Nous sommes le <b>${dd}</b>, il est ${hh} (heure de votre appareil).`;
}
const wikiQ=qs=>{let t=qs.toLowerCase().replace(/[?!.]+/g,' ').trim();
  if(LANG==='en'){t=t.replace(/^(who (is|was|are|were)|what (is|are|was|were)|define|definition of|tell me about|explain|describe|meaning of)\s+(a |an |the )?/,'').trim();return t||qs}
  t=t.replace(/^(dis[- ]moi\s+)?(qui (est|était|etait|sont)|qu['’]est[- ]ce (que|qu['’])|c['’]est quoi|que (signifie|veut dire)|(donne|donnez)[- ]moi la définition d[eu']?|définition d[eu']?|définis|explique[- ]moi|explique|parle[- ]moi d[eu']?|qu['’]est[- ]ce)\s*/,'');
  t=t.replace(/^(le|la|les|l['’]|un|une|des|du|de la|de l['’]|d['’]|de)\s*/,'').trim();return t||qs};
async function wiki(qs){
  const t=wikiQ(qs);if(t.length<2)return null;
  const u='https://'+(LANG==='en'?'en':'fr')+'.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch='+encodeURIComponent(t)+'&gsrlimit=1&prop=extracts|info&exintro=1&explaintext=1&exsentences=3&inprop=url&redirects=1&format=json&origin=*';
  const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),7000);
  try{
    const r=await fetch(u,{signal:ctl.signal}),j=await r.json(),p=Object.values(j.query?.pages||{})[0];
    if(!p||!p.extract)return null;
    const T=toks(t).filter(w=>w.length>3);
    if(T.length&&!T.some(w=>norm(p.title+' '+p.extract).includes(w)))return null;
    return{title:p.title,text:p.extract.trim().slice(0,600),url:/^https:\/\/(fr|en)\.wikipedia\.org\//.test(p.fullurl||'')?p.fullurl:''};
  }catch(e){return null}finally{clearTimeout(to)}
}
function siteAnswer(r,qs){
  const n=r.docs.length+r.cat.length+r.pages.length+r.prj.length+r.svc.length;if(!n)return null;
  const L=encodeURIComponent(qs);
  return `Voici ce que j’ai trouvé dans le site :<br>`+[...r.pages.slice(0,2).map(p=>`<a href="#/${p[0]}">${p[1]}</a>`),...r.cat.slice(0,2).map(x=>`${esc(x.t)} (${x.f}, niveau ${x.n})`),...r.docs.slice(0,3).map(c=>esc(c.title)),...r.prj.slice(0,2).map(p=>`<a href="#/projet/${p.id}">${esc(p.title)}</a>`)].join('<br>')+`<br><a href="#/recherche/${L}">Voir tous les résultats</a>`;
}
const gUrl=t=>'https://www.google.com/search?q='+encodeURIComponent(t);
async function ask(qs){
  const gm=qs.match(/^(?:google|cherche(?:r)? sur google|recherche(?:r)? sur google|search (?:on )?google(?: for)?)\s+(.+)$/i);
  if(gm){addMsg('u',esc(qs));addMsg('b',`Voici la recherche Google prête : <a href="${gUrl(gm[1])}" target="_blank" rel="noopener">${esc(gm[1])}</a>`);return}
  addMsg('u',esc(qs));
  if(!_botInit)await botInit();
  const n=nz(qs);let a=null,ok_=true,el=null;
  a=small(n)||calc(qs)||conv(n)||dateq(n)||capital(n);
  if(!a){const hit=match(qs);if(hit)a=hit.a}
  if(!a){
    const know=/^(who|what|when|where|why|how|define|explain|tell|qui|que|qu|quel|quelle|quels|quelles|quand|ou|pourquoi|combien|c est quoi|definition|definis|explique|parle|dis moi)\b/.test(n),sa=siteAnswer(find(qs),qs);
    const useWiki=async()=>{el=addMsg('b','Je cherche…');const w=await wiki(qs);return w?`<b>${esc(w.title)}</b><br>${esc(w.text)}${w.url?`<br><a href="${w.url}" target="_blank" rel="noopener">Lire la suite sur Wikipédia</a>`:''}<br><span class="small">Source : Wikipédia</span><br><a class="small" href="${gUrl(qs)}" target="_blank" rel="noopener">Chercher sur Google</a>`:null};
    if(know){a=await useWiki()||sa}else{a=sa||await useWiki()}
  }
  if(!a){ok_=false;a=`Je n’ai pas encore la réponse à cette question. Je l’ai transmise à l’équipe, qui m’apprendra la réponse. Vous pouvez aussi écrire à <a href="mailto:${CFG.mail}">${CFG.mail}</a>.<br>Je ne peux pas interroger Google directement depuis le site, mais voici la recherche prête : <a href="${gUrl(qs)}" target="_blank" rel="noopener">Chercher sur Google</a>`}
  if(el)el.innerHTML=a;else addMsg('b',a);
  $('#em').scrollTop=$('#em').scrollHeight;
  if(db)db.from('chat_logs').insert({user_id:user?.id??null,question:qs.slice(0,500),answer:a.replace(/<[^>]+>/g,' ').slice(0,800),matched:ok_}).then(()=>{},()=>{});
}
$('#efx-fab').onclick=()=>{
  const p=$('#efx');p.classList.toggle('open');
  if(p.classList.contains('open')&&!$('#em').children.length)addMsg('b','Bonjour, je suis <b>EFX</b>, votre assistant. Comment puis-je vous aider ?<div class="chips">'+(LANG==='en'?['Subscription prices','How do I pay?','Capital of Cameroon','What is logistics?','What is 15 x 12?']:['Prix des abonnements','Capitale du Cameroun ?','Qu’est-ce que la logistique ?','Combien font 15 x 12 ?']).map(x=>`<button type="button" data-q="${x}">${x}</button>`).join('')+'</div>');
};
$('#ex2').onclick=()=>$('#efx').classList.remove('open');
$('#em').onclick=e=>{const v=e.target.dataset&&e.target.dataset.q;if(v)ask(v)};
$('#ef').onsubmit=e=>{e.preventDefault();const v=$('#ei').value.trim();if(v){$('#ei').value='';ask(v)}};

// ---------- Messagerie / notifications ----------
let _nt=[],_nr=new Set(),_nLast=0,_nTimer=null,_chatUnread=0;
const unread=()=>_nt.filter(n=>!_nr.has(n.id)).length+(_chatUnread||0);
function drawBell(){const b=$('#bell');if(!b)return;b.hidden=!user;const u=unread();b.innerHTML='🔔'+(u?`<span class="bd">${u>9?'9+':u}</span>`:'')}
async function loadNotifs(first){
  if(!db||!user)return;
  const[ns,rs]=await Promise.all([q(db.from('notifications').select('*').order('id',{ascending:false}).limit(60)),q(db.from('notif_reads').select('notif_id,hidden').eq('user_id',user.id))]);
  const hid=new Set(rs.filter(r=>r.hidden).map(r=>r.notif_id)),mine=ns.filter(n=>n.sender!==user.id&&!hid.has(n.id));_nr=new Set(rs.map(r=>r.notif_id));
  if(_nLast&&!first)mine.filter(n=>n.id>_nLast&&!_nr.has(n.id)).slice(0,3).forEach(n=>toast('🔔 '+n.title));
  _nLast=Math.max(_nLast,...mine.map(n=>n.id),0);_nt=mine;drawBell();
  try{const ch=(await db.rpc('my_chats')).data||[];_chatUnread=ch.reduce((n,c)=>n+Number(c.unread||0),0);drawBell()}catch(e){}
}
function startNotifs(){clearInterval(_nTimer);_nt=[];_nr=new Set();_nLast=0;drawBell();if(!db||!user)return;loadNotifs(true);_nTimer=setInterval(()=>{if(!document.hidden)loadNotifs()},60000)}
const contactHtml=cs=>`<h3>Messages du formulaire de contact${cs.some(c=>c.status==='new')?` <span class="tag" style="background:var(--ko);color:#fff">${cs.filter(c=>c.status==='new').length} nouveau(x)</span>`:''}</h3>${cs.map(c=>`<div class="card${c.status==='new'?' upd':''}"><span class="tag">${c.status==='answered'?'répondu':c.status==='read'?'lu':'nouveau'}</span> <span class="small">${dtt(c.created_at)}${c.user_id?' · membre':' · visiteur'}</span><h3>${esc(c.subject)}</h3><p class="small"><b>${esc(c.name)}</b>${c.email?' · '+esc(c.email):''}${c.phone?' · '+esc(c.phone):''}</p><p style="white-space:pre-line">${esc(c.message)}</p>${c.answer?`<p class="small"><b>Votre réponse :</b> ${esc(c.answer)}</p>`:''}<details><summary class="btn sm alt" style="display:inline-block">Répondre</summary><form class="crp row" data-id="${c.id}"><textarea name="text" rows="3" placeholder="Votre réponse…" required style="flex:1 1 100%"></textarea><button class="btn sm">Envoyer la réponse</button></form></details></div>`).join('')||'<p class="small">Aucun message reçu par le formulaire de contact.</p>'}`;
const convsHtml=cs=>`<h3>Conversations</h3>${cs.length?cs.map(c=>`<div class="card"><b>${esc(c.title||'')}</b> <span class="tag">${c.kind==='project'?'projet':'direct'}</span>${Number(c.unread)?` <span class="tag" style="background:var(--ko);color:#fff">${c.unread} nouveau(x)</span>`:''}<p class="small">${esc((c.last_body||'Aucun message').slice(0,90))}</p><a class="btn sm" href="#/discussion/${c.id}">Ouvrir</a></div>`).join(''):'<p class="small">Aucune conversation. Associez-vous à des membres de votre classe ou niveau dans <a href="#/reseau">Assimilés</a>.</p>'}<h3 class="sep">Notifications</h3>`;
async function hideNotif(id){const{error}=await db.from('notif_reads').upsert({user_id:user.id,notif_id:id,hidden:true});error?toast(error.message,1):R.messages()}
async function hideAllNotifs(){if(!confirm('Supprimer tous les messages de votre messagerie ?'))return;const{error}=await db.from('notif_reads').upsert(_nt.map(n=>({user_id:user.id,notif_id:n.id,hidden:true})));error?toast(error.message,1):R.messages()}
R.repetition=async()=>{
  if(need())return;if(!user)return loginCard('Cours de répétition');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
  const isTeacher=profile?.statut==='enseignant'&&!admin,repAssignments=isTeacher?await q(db.from('teacher_assignments').select('*').eq('teacher_id',user.id).eq('assignment_type','repetition').eq('status','accepted')):[];
  if(!_rep&&!admin&&!isTeacher)return set('<div class="card narrow"><h2>Cours de répétition</h2><p>Cette page est réservée aux personnes dont l’inscription aux cours de répétition est validée.</p><a class="btn" href="#/candidature/repetition">S’inscrire aux cours de répétition</a></div>');
  _c=await q(db.from('contents').select('*').eq('section','repetition').order('created_at',{ascending:false}));
  const my=profile?.statut==='eleve'?profile.classe:'N'+profile?.niveau;
  const teacherKeys=repAssignments.flatMap(a=>[a.class_key,a.level_key&&a.level_key!=='all'?'N'+a.level_key:null]).filter(Boolean);
  const list=_c.filter(c=>admin|| (isTeacher?teacherKeys.includes(c.classe):(!String(c.classe||'').trim()||String(c.classe).split(',').map(x=>x.trim()).includes(my))));
  set(`<h2>Cours de répétition</h2><p><a class="btn sm alt" href="#/live">🔴 Live des cours de répétition</a></p><p>${admin?'Tous les contenus.':isTeacher?'Contenus des classes et niveaux qui vous sont attribués.':'Contenus de votre niveau ou de votre classe ('+esc(my)+').'}</p><div class="row"><input id="rq" type="search" placeholder="Rechercher…" aria-label="Rechercher"></div><div id="list" class="grid"></div>`);
  const draw=()=>{const k=toks($('#rq').value);$('#list').innerHTML=list.filter(c=>k.every(w=>norm([c.title,c.description,c.matiere,c.classe].join(' ')).includes(w))).map(contentCard).join('')||'<p>Aucun contenu pour votre classe pour le moment.</p>'};
  $('#rq').oninput=draw;draw();
};
R.annonce=async id=>{
  if(need())return;id=+id;
  const a=(await q(db.from('announcements').select('*').eq('id',id)))[0];
  if(!a)return set('<div class="card"><p>Annonce introuvable.</p><a class="btn" href="#/accueil">Retour à l’accueil</a></div>');
  _c=await q(db.from('contents').select('*').eq('announcement_id',id).eq('is_published',true).order('id',{ascending:false}));
  set(`<a href="#/accueil" class="small">Retour à l’accueil</a><h2>${esc(a.title)}</h2><p><span class="tag">${dt(a.created_at)}</span></p>${a.image_path?`<img src="${esc(pub(a.image_path))}" alt="" style="max-width:100%;border-radius:10px">`:''}${vidOf(a)}<p style="white-space:pre-line">${esc(a.body)}</p>${safe(a.link)?`<a class="btn" href="${esc(safe(a.link))}">Lien associé</a>`:''}<h3 class="sep">Contenu</h3><div class="grid">${_c.map(contentCard).join('')||'<p>Aucun contenu supplémentaire pour le moment.</p>'}</div>`);
};
R.messages=async()=>{
  if(need())return;if(!user)return loginCard('Messagerie');
  await loadNotifs(true);
  const convs=(await db.rpc('my_chats')).data||[];
  const cms=admin?await q(db.from('contact_messages').select('*').order('id',{ascending:false}).limit(100)):[];
  const rows=_nt.slice(),fresh=rows.filter(n=>!_nr.has(n.id));
  set(`<h2>Messagerie</h2><p><a class="btn sm alt" href="#/live">🔴 Événements LIVE</a></p>${admin?contactHtml(cms):''}${convsHtml(convs)}${rows.length?'<button class="btn sm alt" onclick="hideAllNotifs()">Tout supprimer</button>':''}${rows.map(n=>`<div class="card${_nr.has(n.id)?'':' upd'}"><span class="tag">${dtt(n.created_at)}</span>${_nr.has(n.id)?'':' <b class="small">nouveau</b>'}<h3>${esc(n.title)}</h3><p style="white-space:pre-line">${esc(n.body)}</p>${safe(n.link)?`<a class="btn sm" href="${esc(safe(n.link))}">Ouvrir</a> `:''}${!admin?`<button class="btn sm alt" onclick="${n.sender?`openDirect('${n.sender}',${n.id})`:`openAdminChat(${n.id})`}">Répondre</button> `:''}<button class="btn sm danger" onclick="hideNotif(${n.id})">Supprimer</button></div>`).join('')||'<p>Aucun message pour le moment.</p>'}`);
  document.querySelectorAll('.crp').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const id=+f.dataset.id,c=cms.find(x=>x.id===id),text=f.elements.text.value.trim();if(!text)return;
    const{error}=await db.rpc('reply_contact',{p_id:id,p_text:text});if(error)return toast(error.message,1);
    if(c.user_id)toast('Réponse envoyée dans la messagerie de l’utilisateur');
    else if(c.email){toast('Réponse enregistrée : votre application e-mail s’ouvre pour l’envoyer');location.href='mailto:'+c.email+'?subject='+encodeURIComponent('Re : '+c.subject)+'&body='+encodeURIComponent(text)}
    else if(c.phone){toast('Réponse enregistrée : WhatsApp s’ouvre pour l’envoyer');window.open('https://wa.me/237'+digits(c.phone)+'?text='+encodeURIComponent(text),'_blank','noopener')}
    else toast('Réponse enregistrée');
    setTimeout(()=>R.messages(),500)});
  if(admin&&cms.some(c=>c.status==='new'))db.from('contact_messages').update({status:'read'}).eq('status','new').then(()=>{},()=>{});
  if(fresh.length){await db.from('notif_reads').insert(fresh.map(n=>({user_id:user.id,notif_id:n.id})));fresh.forEach(n=>_nr.add(n.id));drawBell()}
};

// ---------- Portfolio (administrateur) et bio du PDG ----------
const BIOF=[['etat_civil','État civil complet'],['contacts','Contacts'],['qualifications','Qualifications et aptitudes'],['cursus','Cursus scolaire'],['niveau','Niveau d’étude actuel'],['histoire','Mon histoire']];
async function decideBio(uid,ok_){const{error}=await db.rpc('decide_bio',{p_uid:uid,accept:ok_});error?toast(error.message,1):(toast(ok_?'Accès accordé':'Accès refusé'),route())}
R.portfolio=async()=>{
  if(need())return;
  if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2><p>Cette page est réservée à l’administrateur.</p></div>');
  const sg=(await q(db.from('site_signatory').select('*').limit(1)))[0]||{},bg=(await q(db.from('bio_pdg').select('*').limit(1)))[0]||{data:{},photos:[],videos:[]},d=bg.data||{};
  const reqs=await q(db.from('bio_requests').select('*,profiles(full_name,phone)').order('created_at',{ascending:false}));
  set(`<h2>Portfolio</h2><p class="small">Page réservée à l’administrateur.</p>
  <form id="bm" class="card"><h3>1. Ma signature (biométrie)</h3><p class="small">Cette image figure en bas des factures, fiches d’inscription, attestations et certificats générés par le site.</p>${sg.signature_path?`<p class="small">Signature actuelle :</p><div class="avl" style="width:180px;height:90px;border-radius:8px"><img src="${esc(db.storage.from('signature').getPublicUrl(sg.signature_path).data.publicUrl)}" alt="Signature" style="object-fit:contain;background:#fff"></div>`:''}<label>Signature (image)<input type="file" name="sig" accept="image/*" ${sg.signature_path?'':'required'}></label><button class="btn">Enregistrer ma signature</button></form>
  <form id="bb" class="card"><h3>2. Ma bibliographie</h3><p class="small">Visible uniquement par les utilisateurs dont vous acceptez la demande (bouton « Bio du PDG » de la page À propos).</p>${BIOF.map(([k,l])=>`<label>${l}<textarea name="${k}" rows="3">${esc(d[k]||'')}</textarea></label>`).join('')}<label>Ajouter des photos<input type="file" name="photos" accept="image/*" multiple></label>${(bg.photos||[]).length?`<p class="small">${bg.photos.length} photo(s) enregistrée(s) <button type="button" class="btn sm danger" id="bpx">Supprimer toutes les photos</button></p>`:''}<label>Liens vidéo (un par ligne : YouTube…)<textarea name="videos" rows="3">${esc((bg.videos||[]).join('\n'))}</textarea></label><button class="btn">Enregistrer ma bibliographie</button></form>
  <h3>Demandes d’accès à la bio</h3>${tbl(reqs.map(r=>({...r,qui:`${r.profiles?.full_name||''} ${r.profiles?.phone||''}`})),['created_at','qui','status'],r=>r.status==='pending'?`<button class="btn sm" onclick="decideBio('${r.user_id}',true)">Accepter</button> <button class="btn sm danger" onclick="decideBio('${r.user_id}',false)">Refuser</button>`:r.status==='approved'?`<button class="btn sm danger" onclick="decideBio('${r.user_id}',false)">Retirer l’accès</button>`:'')}`);
  $('#bm').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));
    try{let path=sg.signature_path||null;
      if(v.sig&&v.sig.size){const b=await fit(v.sig,800),p='sign-'+Date.now()+'.jpg',u=await db.storage.from('signature').upload(p,b,{contentType:'image/jpeg'});if(u.error)throw u.error;if(path)await db.storage.from('signature').remove([path]);path=p}
      if(!path)throw new Error('Choisissez l’image de votre signature');const r=await db.from('site_signatory').upsert({id:1,signature_path:path,updated_at:new Date().toISOString()});if(r.error)throw r.error;
      SIGN=null;toast('Signature enregistrée');route()}catch(x){toast(x.message||'Échec de l’enregistrement',1)}};
  $('#bb').onsubmit=async e=>{e.preventDefault();const f=new FormData(e.target),data={};BIOF.forEach(([k])=>data[k]=f.get(k)||'');
    try{const ph=[...(bg.photos||[])];let i=0;
      for(const file of f.getAll('photos')){if(!file||!file.size)continue;const p='photos/'+Date.now()+'-'+(i++)+'.jpg',u=await db.storage.from('bio').upload(p,await fit(file,1400),{contentType:'image/jpeg'});if(u.error)throw u.error;ph.push(p)}
      const vids=String(f.get('videos')||'').split('\n').map(x=>x.trim()).filter(x=>/^https?:\/\//.test(x));
      const r=await db.from('bio_pdg').upsert({id:1,data,photos:ph,videos:vids});if(r.error)throw r.error;toast('Bibliographie enregistrée');route()}catch(x){toast(x.message||'Échec de l’enregistrement',1)}};
  if($('#bpx'))$('#bpx').onclick=async()=>{if(!confirm('Supprimer toutes les photos de la bibliographie ?'))return;await db.storage.from('bio').remove(bg.photos);const r=await db.from('bio_pdg').upsert({id:1,data:d,photos:[],videos:bg.videos||[]});r.error?toast(r.error.message,1):route()};
};
R.bio=async()=>{
  if(need())return;if(!user)return loginCard('Bio du PDG');
  const my=admin?{status:'approved'}:(await q(db.from('bio_requests').select('*').eq('user_id',user.id)))[0];
  if(!my||my.status==='rejected'){
    set(`<div class="card narrow"><h2>Bio du PDG</h2>${my?'<p>Votre précédente demande n’a pas été acceptée. Vous pouvez en faire une nouvelle.</p>':'<p>Cette section est accessible sur demande, avec l’accord de l’administrateur.</p>'}<button class="btn" id="rb">Demander l’accès</button></div>`);
    $('#rb').onclick=async()=>{const{error}=await db.rpc('request_bio');if(error)return toast(error.message,1);toast('Demande envoyée');waBanner('Bonjour, je demande l’accès à la bio du PDG sur EFX STUDYPLACE ('+(profile?.full_name||'')+').');route()};return}
  if(my.status==='pending')return set('<div class="card narrow"><h2>Bio du PDG</h2><p>Votre demande est en attente de validation par l’administrateur.</p></div>');
  const{data,error}=await db.rpc('get_bio');
  if(error||!data)return set('<div class="card narrow"><h2>Bio du PDG</h2><p>Le contenu n’est pas encore disponible.</p></div>');
  const urls=[];for(const p of data.photos||[]){const r=await db.storage.from('bio').createSignedUrl(p,3600);if(r.data)urls.push(r.data.signedUrl)}
  const who=esc(profile?.full_name||user.email||''),wm='url(data:image/svg+xml,'+encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' width='280' height='160'><text x='20' y='90' transform='rotate(-22 140 80)' font-family='sans-serif' font-size='17' fill='rgba(128,128,128,.28)'>${who}</text></svg>`).replace(/'/g,'%27').replace(/\(/g,'%28').replace(/\)/g,'%29')+')';
  const d=data.data||{};
  set(`<div class="nocopy" style="position:relative" oncontextmenu="return false" oncopy="return false" oncut="return false"><div style="position:absolute;inset:0;background-image:${wm};pointer-events:none;z-index:2"></div><h2>Bio du PDG</h2><p class="small">Document personnel : consultation seule, ne pas diffuser.</p>${BIOF.filter(([k])=>d[k]).map(([k,l])=>`<div class="card"><h3>${l}</h3><p style="white-space:pre-line">${esc(d[k])}</p></div>`).join('')}${urls.length?`<div class="grid">${urls.map(u=>`<img src="${esc(u)}" alt="" draggable="false">`).join('')}</div>`:''}${(data.videos||[]).length?`<h3>Vidéos</h3>${data.videos.map(v=>`<p><a href="${esc(v)}" target="_blank" rel="noopener">${esc(v)}</a></p>`).join('')}`:''}</div>`);
};

// ---------- Étape 3 : primes, certificats, attestations, formations, enseignants ----------
let _prizes=[],_myCerts=[],_myAtts=[],_fcert=[],_fid=null,_etid=null;
async function loadPrizes(){_prizes=db&&user?await q(db.from('prizes').select('*').eq('user_id',user.id).order('id',{ascending:false})):[]}
const bestRate=()=>_prizes.filter(x=>!x.used_at).reduce((m,x)=>Math.max(m,x.rate),0);
const pr=p=>Math.round(p.price*(100-bestRate())/100);
const docsCard=()=>(_myCerts.length||_myAtts.length)?`<div class="card"><h3>Mes certificats et attestations</h3>${_myCerts.map(c=>`<p>Certificat : ${esc(c.data.formation)} <button class="btn sm" onclick="certMy(${c.id})">Télécharger le certificat</button></p>`).join('')}${_myAtts.map(a=>`<p>Attestation de fin de cours <button class="btn sm" onclick="attMy(${a.id})">Télécharger l’attestation</button></p>`).join('')}</div>`:'';
const CURSA={
  certificat:{acc:[138,101,8],dark:[70,48,4],pat:[[240,222,160],[226,196,108]],tint:[250,243,220],tint2:[243,232,196],title:'CERTIFICAT',sub:'de formation'},
  attestation:{acc:[184,134,11],dark:[60,40,0],pat:[[246,233,189],[229,200,120]],tint:[253,248,232],tint2:[246,233,189],title:'ATTESTATION',sub:'de fin de cours'}};
function loadQR(){return window.qrcode?Promise.resolve():new Promise(r=>{const sc=document.createElement('script');sc.src='https://cdnjs.cloudflare.com/ajax/libs/qrcode-generator/1.4.4/qrcode.min.js';sc.onload=r;sc.onerror=r;document.head.appendChild(sc)})}
function drawQR(doc,text,x,y,size){
  if(!window.qrcode)return false;
  try{const qr=window.qrcode(0,'M');qr.addData(text);qr.make();const n=qr.getModuleCount(),m=size/n;doc.setFillColor(20,20,20);
    for(let r=0;r<n;r++)for(let c=0;c<n;c++)if(qr.isDark(r,c))doc.rect(x+c*m,y+r*m,m+.02,m+.02,'F');return true}catch(e){return false}
}
const verifyBase=()=>location.origin+location.pathname+'#/verification';
const dlong=d=>new Date(d).toLocaleDateString('fr-FR',{day:'numeric',month:'long',year:'numeric'});
async function pdfCursa(doc,kind,o){
  const C=CURSA[kind],[ar,ag,ab]=C.acc,W=PG.W,H=PG.H,X=62;
  // Double encadrement aux couleurs du logo EFX : or et brun foncé.
  doc.setDrawColor(184,134,11);doc.setLineWidth(1.15);doc.roundedRect(5,5,W-10,H-10,4,4,'S');
  doc.setDrawColor(60,40,0);doc.setLineWidth(.35);doc.roundedRect(8,8,W-16,H-16,3,3,'S');
  // motif de carrés arrondis à gauche
  for(let y=4;y<H-8;y+=6.2){const f=1-Math.pow(y/172,2.2);if(f<=0)continue;const xm=6+60*f;
    for(let x=2;x<xm;x+=6.2){const h=Math.sin(x*12.9898+y*78.233)*43758.5453,r=h-Math.floor(h);doc.setFillColor(...(r>.55?C.pat[1]:C.pat[0]));doc.roundedRect(x,y,5.2,5.2,1.2,1.2,'F')}}
  // médaille
  const cx=72,cy=27;doc.setFillColor(...C.tint2);
  doc.triangle(cx-7,cy+8,cx-1,cy+9,cx-5,cy+24,'F');doc.triangle(cx+7,cy+8,cx+1,cy+9,cx+5,cy+24,'F');
  for(let i=0;i<20;i++){const a=i/20*2*Math.PI;doc.circle(cx+Math.cos(a)*10,cy+Math.sin(a)*10,2.5,'F')}
  doc.setFillColor(...C.tint);doc.circle(cx,cy,10,'F');doc.setDrawColor(ar,ag,ab);doc.setLineWidth(.7);doc.circle(cx,cy,8,'S');doc.setLineWidth(.3);doc.circle(cx,cy,6.4,'S');
  doc.setLineWidth(.5);for(let i=0;i<5;i++){const a1=-Math.PI/2+i*4*Math.PI/5,a2=-Math.PI/2+(i+1)*4*Math.PI/5;doc.line(cx+Math.cos(a1)*4.6,cy+Math.sin(a1)*4.6,cx+Math.cos(a2)*4.6,cy+Math.sin(a2)*4.6)}
  // titre
  doc.setFont('helvetica','bold');let fs=52;doc.setFontSize(fs);while(doc.getTextWidth(C.title)>128&&fs>30){fs-=2;doc.setFontSize(fs)}
  doc.setTextColor(ar,ag,ab);doc.text(C.title,88,35);
  doc.setFont('times','italic');doc.setFontSize(28);doc.setTextColor(30,30,30);doc.text(C.sub,91,48);
  // logo du site (haut à droite)
  try{doc.addImage(await toData('icon-192.png'),'PNG',W-72,11,15,15)}catch(e){}
  doc.setFont('helvetica','bold');doc.setFontSize(22);doc.setTextColor(ar,ag,ab);doc.text('EFX',W-55,21);doc.setFontSize(7.4);doc.text('STUDYPLACE',W-54.6,26);
  doc.setFont('helvetica','normal');doc.setFontSize(7.5);doc.setTextColor(90);doc.text('N° '+o.no,W-14,33,{align:'right'});
  // icônes discrètes à droite
  doc.setFillColor(...C.tint);doc.setDrawColor(...C.tint2);doc.setLineWidth(.6);
  doc.roundedRect(214,62,17,29,2.5,2.5,'F');doc.setFillColor(255,255,255);doc.circle(222.5,87,1.6,'F');doc.setFillColor(...C.tint);
  [[258,70],[258,76],[258,82]].forEach(([x,y])=>{doc.ellipse(x,y,11,3.4,'F')});doc.rect(247,70,22,12,'F');doc.ellipse(258,82,11,3.4,'F');
  doc.roundedRect(212,100,50,32,2.5,2.5,'F');doc.setFillColor(255,255,255);doc.rect(212,106,50,.8,'F');doc.setFont('helvetica','bold');doc.setFontSize(20);doc.setTextColor(...C.tint2);doc.text('</>',237,125,{align:'center'});doc.setFillColor(...C.tint);
  doc.circle(272,112,7,'F');doc.circle(279,115,5.5,'F');doc.circle(266,116,5,'F');doc.rect(266,113,13,8,'F');
  doc.roundedRect(222,139,18,18,2,2,'F');for(let i=0;i<4;i++){doc.rect(224+i*4,136.5,1.6,2.5,'F');doc.rect(224+i*4,157,1.6,2.5,'F')}
  doc.setDrawColor(...C.tint);doc.setLineWidth(2.2);doc.circle(252,146,7,'S');doc.line(257,151,264,158);doc.setLineWidth(.3);
  doc.setFillColor(...C.tint);doc.rect(268,132,5,8,'F');doc.rect(275,127,5,13,'F');doc.rect(282,120,5,20,'F');
  // texte
  doc.setTextColor(0);doc.setFont('helvetica','normal');doc.setFontSize(13);doc.text(T_(o.intro),X,72);
  doc.setFont('helvetica','bold');fs=26;doc.setFontSize(fs);while(doc.getTextWidth(T_(o.name))>160&&fs>14){fs-=1;doc.setFontSize(fs)}doc.text(T_(o.name),X,84);
  doc.setFont('helvetica','normal');doc.setFontSize(11);const mid=doc.splitTextToSize(T_(o.mid),160);doc.text(mid,X,94);let y=94+mid.length*5+9;
  doc.setFont('helvetica','bold');doc.setFontSize(22);doc.setTextColor(ar,ag,ab);const mn=doc.splitTextToSize(T_(o.main),150);doc.text(mn,X,y);y+=mn.length*9+3;
  doc.setFont('helvetica','normal');doc.setFontSize(12.5);doc.setTextColor(20);o.lines.forEach(l=>{doc.text(T_(l),X,y);y+=7.5});
  // signatures
  const ys=167;doc.setDrawColor(40);doc.setLineWidth(.3);doc.line(X,ys,X+52,ys);
  try{const g=await loadSign();if(g&&g.signature_path){const u=db.storage.from('signature').getPublicUrl(g.signature_path).data.publicUrl;doc.addImage(await toData(u),'JPEG',X+4,ys-22,44,21)}}catch(e){}
  doc.setFontSize(8);doc.setTextColor(40);doc.text('Signature du Directeur',X,ys+4.5);doc.setFontSize(6.8);doc.setTextColor(90);doc.text('Président Directeur Général · EFX STUDYPLACE',X,ys+8.5);
  doc.setDrawColor(40);doc.line(X+66,ys,X+118,ys);
  doc.setFont('times','italic');fs=21;doc.setFontSize(fs);while(doc.getTextWidth(T_(o.name))>50&&fs>9){fs-=1;doc.setFontSize(fs)}doc.setTextColor(ar,ag,ab);doc.text(T_(o.name),X+67,ys-2);
  doc.setFont('helvetica','normal');doc.setFontSize(8);doc.setTextColor(40);doc.text(T_(o.holder),X+66,ys+4.5);
  // note, code de validation, QR
  doc.setFontSize(6.6);doc.setTextColor(70);doc.text(doc.splitTextToSize(T_(o.note),136),14,H-26);
  doc.setDrawColor(ar,ag,ab);doc.setLineWidth(.5);doc.roundedRect(160,H-33,74,15,3.5,3.5,'S');
  doc.setFont('helvetica','bold');doc.setFontSize(6.6);doc.setTextColor(ar,ag,ab);doc.text('CODE DE VALIDATION :',165,H-27.5);
  doc.setFont('courier','normal');doc.setFontSize(8.4);doc.setTextColor(20);doc.text(String(o.code||'(non disponible)'),165,H-22);
  doc.setFillColor(255,255,255);doc.setDrawColor(215);doc.setLineWidth(.4);doc.roundedRect(241,H-46,31,31,4,4,'FD');
  if(o.code)drawQR(doc,verifyBase()+'/'+o.code,243.5,H-43.5,26);
  doc.setFont('helvetica','normal');doc.setFontSize(6.2);doc.setTextColor(ar,ag,ab);doc.text('Pointez la caméra pour vérifier l’authenticité.',W-13,H-15,{angle:90});
  doc.setFontSize(6.8);doc.setTextColor(70);doc.text(T_('Responsable : EFX STUDYPLACE · Ambam, Sud-Cameroun · '+CFG.mail),W/2,H-12,{align:'center'});
}
async function certPdf(c){
  if(c.revoked_at&&!admin)return toast('Ce document a été révoqué',1);
  const doc=pdfNewL();if(!doc)return;await loadQR();const d=c.data||{},inf=await efxInfo('f:'+c.form_id,c.user_id);
  await pdfCursa(doc,'certificat',{no:c.no,code:c.verify_code,holder:'Signature du titulaire',intro:'Nous certifions que',name:d.nom||'',mid:'a suivi avec succès toutes les étapes de la formation suivante sur notre plateforme d’apprentissage :',main:d.formation||'',
    lines:[d.duree?'Avec une durée de '+d.duree:'','Formation suivie entre le '+(d.debut?dlong(d.debut):'-')+' et le '+(d.fin?dlong(d.fin):'-'),...efxLines(inf)].filter(Boolean),
    note:'Ce certificat atteste de la réussite à la formation décrite ici sur la plateforme EFX STUDYPLACE, authentifiée par son enregistrement dans la base de données. Vous pouvez en vérifier l’authenticité à l’aide du code QR ou sur '+verifyBase()+', en utilisant le code figurant sur ce certificat.'});
  pdfFoot(doc);efxSave(doc,c.no+'.pdf');
}
async function attPdf(a){
  if(a.revoked_at&&!admin)return toast('Ce document a été révoqué',1);
  const doc=pdfNewL();if(!doc)return;await loadQR();const d=a.data||{},nm=d._nom||((d.nom||'')+' '+(d.prenom||'')).trim(),inf=await efxInfo('r:%',a.user_id);
  await pdfCursa(doc,'attestation',{no:a.no,code:a.verify_code,holder:'Signature du titulaire',intro:'Nous attestons que',name:nm,mid:'a suivi les cours de répétition suivants sur notre plateforme d’apprentissage :',main:'Cours de répétition',
    lines:[inf&&inf.n>0&&inf.avg!=null?'Note finale (moyenne générale des évaluations) : '+Number(inf.avg).toFixed(2).replace('.',',')+' / 20':'Avec une moyenne de '+Number(a.average).toFixed(2).replace('.',',')+' / 20','Cours suivis entre le '+dlong(a.period_start)+' et le '+dlong(a.period_end),...efxMatLine(inf)],
    note:'Cette attestation atteste du suivi des cours de répétition décrits ici sur la plateforme EFX STUDYPLACE, authentifiée par son enregistrement dans la base de données. Vous pouvez en vérifier l’authenticité à l’aide du code QR ou sur '+verifyBase()+', en utilisant le code figurant sur cette attestation.'});
  // page 2 : informations d'inscription
  doc.addPage();let y=await pdfHead(doc);doc.setDrawColor(184,134,11);doc.setLineWidth(1);doc.roundedRect(5,5,PG.W-10,PG.H-10,4,4,'S');doc.setDrawColor(27,122,58);doc.setLineWidth(.35);doc.roundedRect(8,8,PG.W-16,PG.H-16,3,3,'S');doc.setFont('helvetica','bold');doc.setFontSize(14);doc.setTextColor(16,74,40);doc.text('Informations d’inscription',14,y);y+=8;doc.setTextColor(0);
  const LBL={telephone:'Téléphone',pere:'Nom du père ou tuteur',mere:'Nom de la mère ou tutrice',tel_pere:'Téléphone du père ou tuteur',tel_mere:'Téléphone de la mère ou tutrice',nom:'Nom',prenom:'Prénom',sexe:'Sexe',date_naissance:'Date de naissance',lieu_naissance:'Lieu de naissance',cni:'N° de CNI ou passeport',adresse:'Adresse',email:'E-mail',langue:'Première langue',matieres:'Matières ou niveau à renforcer',classe:'Classe',categorie:'Catégorie',niveau:'Niveau',residence:'Lieu de résidence',nationalite:'Nationalité'};
  const items=Object.entries(d).filter(([k,v])=>v&&!/_file$|^_/.test(k)&&typeof v!=='object').map(([k,v])=>[LBL[k]||k.replace(/_/g,' ').replace(/^./,c=>c.toUpperCase()),String(v)]);
  const half=Math.ceil(items.length/2),cols=[items.slice(0,half),items.slice(half)],xs=[14,153],ws=[134,130];
  cols.forEach((col,i)=>{let yy=y;col.forEach(([k,v])=>{yy=pdfKV(doc,yy,k,v,xs[i],ws[i])})});
  pdfFoot(doc);efxSave(doc,a.no+'.pdf');
}
const certMy=id=>{const c=_myCerts.find(x=>x.id===id);if(c)certPdf(c)},certMine=id=>{const c=_fcert.find(x=>x.id===id);if(c)certPdf(c)},attMy=id=>{const a=_myAtts.find(x=>x.id===id);if(a)attPdf(a)};
async function setField(t,id,f,v){const{error}=await db.from(t).update({[f]:v}).eq('id',id);error?toast(error.message,1):route()}
async function setStep(fid,uid,n,on){const{error}=await db.rpc('set_step',{fid,uid,p_step:n,p_done:on});error?toast(error.message,1):toast(on?'Étape validée':'Étape retirée')}
async function issueCert(fid,uid){const{error}=await db.rpc('issue_certificate',{fid,uid});error?toast(error.message,1):(toast('Certificat délivré'),route())}
async function rmMember(fid,uid){if(!confirm('Retirer ce membre de la formation ?'))return;const{error}=await db.from('formation_members').delete().eq('form_id',fid).eq('user_id',uid);error?toast(error.message,1):route()}
async function rmTeacher(uid){if(!confirm('Retirer le statut d’enseignant à cet utilisateur ?'))return;const{error}=await db.rpc('remove_teacher',{p_uid:uid});error?toast(error.message,1):(toast('Enseignant retiré'),route())}

R.primes=async()=>{
  if(need())return;if(!user)return loginCard('Mes primes');
  await loadPrizes();
  set(`<h2>Mes primes</h2><p>Une prime vous donne une réduction sur votre prochain réabonnement.</p>${_prizes.map(x=>`<div class="card"><span class="tag">${x.used_at?'utilisée':'disponible'}</span><h3>${x.rate} % de réduction</h3><p>${esc(x.reason||'')}</p><p class="small">Attribuée le ${dt(x.created_at)}</p>${x.used_at?'':'<a class="btn sm" href="#/abonnement">Utiliser maintenant</a>'}</div>`).join('')||'<p>Aucune prime pour le moment.</p>'}`);
};
R.formations=async()=>{
  if(need())return;if(!user)return loginCard('Formations');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
  const[fs,mine]=await Promise.all([q(db.from('forms').select('*').eq('is_formation',true).eq('is_active',true).order('id',{ascending:false})),user?q(db.from('formation_members').select('form_id').eq('user_id',user.id)):[]]);
  const mem=new Set(mine.map(m=>m.form_id)),me=profile?.statut==='eleve'?'eleve':'etudiant';
  set(`<h2>Formations</h2><p>Inscrivez-vous à une formation, suivez ses étapes et recevez un certificat à la fin.</p><div class="grid">${fs.filter(f=>f.audience==='tous'||f.audience===me||admin).map(f=>`<div class="card"><h3>${esc(f.title)}</h3><p class="small">${f.duration?'Durée : '+esc(f.duration):''}${f.start_date?' · du '+dt(f.start_date):''}${f.end_date?' au '+dt(f.end_date):''}</p><p>${esc(f.description)}</p><p><b>${f.payment_amount?fmt(f.payment_amount):'Gratuit'}</b></p>${mem.has(f.id)||admin?`<a class="btn sm" href="#/formation/${f.id}">Ouvrir</a>`:`<a class="btn sm" href="#/candidature/f${f.id}">S’inscrire</a>`}</div>`).join('')||'<p>Aucune formation pour le moment.</p>'}</div>`);
};
R.formation=async id=>{
  if(need())return;if(!user)return loginCard('Formation');id=+id;
  const f=(await q(db.from('forms').select('*').eq('id',id)))[0];
  if(!f)return set('<div class="card"><p>Formation introuvable.</p><a class="btn" href="#/formations">Retour</a></div>');
  const m=(await q(db.from('formation_members').select('*').eq('form_id',id).eq('user_id',user.id)))[0],tch=(await q(db.from('teacher_formations').select('form_id').eq('form_id',id).eq('user_id',user.id)))[0];
  if(!m&&!tch&&!admin)return set(`<div class="card narrow"><h2>${esc(f.title)}</h2><p>Le contenu de cette formation est réservé à ses membres.</p><a class="btn" href="#/candidature/f${id}">S’inscrire</a></div>`);
  _c=await q(db.from('contents').select('*').eq('form_id',id).order('created_at',{ascending:false}));
  const steps=f.steps||[],done=new Set(m?.steps_done||[]),cert=(await q(db.from('certificates').select('*').eq('form_id',id).eq('user_id',user.id)))[0];_fcert=cert?[cert]:[];
  set(`<a href="#/formations" class="small">Retour aux formations</a><h2>${esc(f.title)}</h2><p><a class="btn sm alt" href="#/live">🔴 Live de formation</a></p><p>${esc(f.description)}</p><p class="small">${f.duration?'Durée : '+esc(f.duration)+' · ':''}${f.start_date?'du '+dt(f.start_date)+' ':''}${f.end_date?'au '+dt(f.end_date):''}</p>
  ${steps.length&&m?`<h3>Mes étapes</h3><progress value="${[...done].filter(x=>x<=steps.length).length}" max="${steps.length}"></progress><div class="card">${steps.map((x,i)=>`<p>${done.has(i+1)?'✔':'☐'} ${i+1}. ${esc(x)}</p>`).join('')}</div>`:''}
  ${cert?`<div class="card"><b>Certificat disponible</b> <button class="btn sm" onclick="certMine(${cert.id})">Télécharger le certificat</button></div>`:''}
  <h3>Contenu</h3><div class="grid">${_c.filter(c=>c.is_published).map(contentCard).join('')||'<p>Aucun contenu publié pour le moment.</p>'}</div>`);
};
R.enseignant=async()=>{
  if(need())return;if(!user)return loginCard('Espace enseignant');
  if(!sub&&!admin)return set('<div class="card narrow"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');if(profile?.statut!=='enseignant'&&!admin)return set('<div class="card narrow"><h2>Espace enseignant</h2><p>Cette page est réservée aux enseignants désignés par l’administrateur.</p></div>');
  const tf=await q(db.from('teacher_formations').select('form_id').eq('user_id',user.id));
  const fs=tf.length?await q(db.from('forms').select('id,title').in('id',tf.map(x=>x.form_id))):[];
  const repTargets=await q(db.from('teacher_assignments').select('*').eq('teacher_id',user.id).eq('assignment_type','repetition').eq('status','accepted'));
  const repTargetsUse=repTargets.filter(a=>(a.class_key||a.level_key)&&(a.level_key!=='all'||admin));
  const mine=await q(db.from('contents').select('*').eq('uploaded_by',user.id).order('id',{ascending:false}));
  set(`<h2>Espace enseignant</h2>${fs.length?`<form id="tu" class="card"><h3>Déposer un cours de formation</h3><div class="fields"><label>Formation<select name="form_id" required>${fs.map(f=>`<option value="${f.id}">${esc(f.title)}</option>`).join('')}</select></label><label>Matière<input name="matiere" required></label><label>Niveau ou classe concerné<input name="niveau" required></label><label>Titre du cours<input name="title" required></label></div><label>Fichier (Word, PDF, vidéo, audio, image…)<input type="file" name="file" required></label><p class="small">Votre nom (${esc(profile?.full_name||'')}) est enregistré avec le cours. L’administrateur décide ensuite de l’afficher ou non.</p><button class="btn">Envoyer le cours</button></form>`:'<p>Aucune formation ne vous est encore attribuée.</p>'}${repTargetsUse.length?`<form id="tr" class="card"><h3>Déposer un cours de répétition</h3><label>Affectation<select name="assignment_id" required>${repTargetsUse.map(a=>`<option value="${a.id}">${esc(a.level_key==='all'?'Tous niveaux · cours '+(a.form_id||'répétition'):a.class_key||('Niveau '+a.level_key))}</option>`).join('')}</select></label><div class="fields"><label>Matière<input name="matiere" required></label><label>Titre du cours<input name="title" required></label></div><label>Fichier (Word, PDF, vidéo, audio, image…)<input type="file" name="file" required></label><button class="btn">Envoyer le cours de répétition</button></form>`:''}<h3>Mes cours déposés</h3>${tbl(mine.map(x=>({...x,etat:x.is_published?'affiché':'en attente'})),['created_at','title','matiere','niveau','etat'])}`);
  if($('#tu'))$('#tu').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),file=v.file;
    try{const path='formation/'+v.form_id+'/'+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_'),u=await db.storage.from('cours').upload(path,file);if(u.error)throw u.error;
      const r=await db.from('contents').insert({section:'formation',form_id:+v.form_id,kind:guess(file.name),title:v.title,matiere:v.matiere,niveau:v.niveau,author:profile?.full_name||null,uploaded_by:user.id,file_path:path,mime_type:file.type||null,size_bytes:file.size,is_published:false,is_premium:false});
      if(r.error)throw r.error;toast('Cours envoyé : en attente de validation');route()}catch(x){toast(x.message||'Échec de l’envoi',1)}};
  if($('#tr'))$('#tr').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),file=v.file,a=repTargetsUse.find(x=>x.id===+v.assignment_id);if(!a)return toast('Affectation introuvable',1);try{const path='repetition/'+a.id+'/'+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_'),u=await db.storage.from('cours').upload(path,file);if(u.error)throw u.error;const target=a.class_key||(a.level_key&&a.level_key!=='all'?'N'+a.level_key:null);const r=await db.from('contents').insert({section:'repetition',teacher_assignment_id:a.id,classe:target,niveau:a.level_key&&a.level_key!=='all'?a.level_key:null,kind:guess(file.name),title:v.title,matiere:v.matiere,author:profile?.full_name||null,uploaded_by:user.id,file_path:path,mime_type:file.type||null,size_bytes:file.size,is_published:false,is_premium:false});if(r.error)throw r.error;toast('Cours de répétition envoyé : en attente de validation');route()}catch(x){toast(x.message||'Échec de l’envoi',1)}};
};

async function formationAdmin(head){
  const f=(await q(db.from('forms').select('*').eq('id',_fid)))[0];if(!f){_fid=null;return route()}
  const[mem,cs,ce,us]=await Promise.all([q(db.from('formation_members').select('*,profiles(full_name,phone)').eq('form_id',_fid)),q(db.from('contents').select('*').eq('form_id',_fid).order('id',{ascending:false})),q(db.from('certificates').select('user_id').eq('form_id',_fid)),db.rpc('list_users').then(r=>r.data||[])]);
  const steps=f.steps||[],has=new Set(ce.map(c=>c.user_id));
  set(head+`<button class="btn sm alt" onclick="_fid=null;route()">Retour aux formations</button><h3>${esc(f.title)}</h3>
  <h4>Membres (${mem.length})</h4><div class="tw"><table><tr><th>Nom</th><th>Téléphone</th>${steps.map((x,i)=>`<th title="${esc(x)}">Étape ${i+1}</th>`).join('')}<th>Actions</th></tr>${mem.map(m=>`<tr><td>${esc(m.profiles?.full_name)}</td><td>${esc(m.profiles?.phone)}</td>${steps.map((x,i)=>`<td><input type="checkbox" ${(m.steps_done||[]).includes(i+1)?'checked':''} onchange="setStep(${_fid},'${m.user_id}',${i+1},this.checked)"></td>`).join('')}<td>${has.has(m.user_id)?'<span class="ok">Certificat délivré</span>':`<button class="btn sm" onclick="issueCert(${_fid},'${m.user_id}')">Délivrer le certificat</button>`} <button class="btn sm danger" onclick="rmMember(${_fid},'${m.user_id}')">Retirer</button></td></tr>`).join('')||'<tr><td>Aucun membre.</td></tr>'}</table></div>
  <form id="am" class="row"><select name="uid" required><option value="">Ajouter un membre…</option>${us.filter(u=>!u.is_adm&&!mem.some(m=>m.user_id===u.id)).map(u=>`<option value="${u.id}">${esc(u.full_name||u.email)}${u.phone?' · '+esc(u.phone):''}</option>`).join('')}</select><button class="btn sm">Ajouter</button></form>
  <h4>Contenu de la formation</h4><form id="ac2" class="card"><div class="fields"><label>Titre<input name="title" required></label><label>Matière<input name="matiere"></label><label>Niveau ou classe<input name="niveau"></label></div><label>Fichier (Word, PDF, vidéo, audio, image…)<input type="file" name="file" required></label><label><span><input type="checkbox" name="pub" checked> Affiché aux membres</span></label><button class="btn">Ajouter le contenu</button></form>${tbl(cs.map(x=>({...x,etat:x.is_published?'affiché':'en attente',par:x.author||''})),['title','matiere','niveau','par','etat'],x=>`<button class="btn sm alt" onclick="setField('contents',${x.id},'is_published',${!x.is_published})">${x.is_published?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="del('contents',${x.id})">Supprimer</button>`)}`);
  $('#am').onsubmit=async e=>{e.preventDefault();const{error}=await db.from('formation_members').insert({form_id:_fid,user_id:e.target.uid.value});error?toast(error.message,1):route()};
  $('#ac2').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),file=v.file;
    try{const path='formation/'+_fid+'/'+Date.now()+'-'+file.name.replace(/[^\w.-]/g,'_'),u=await db.storage.from('cours').upload(path,file);if(u.error)throw u.error;
      const r=await db.from('contents').insert({section:'formation',form_id:_fid,kind:guess(file.name),title:v.title,matiere:v.matiere||null,niveau:v.niveau||null,author:'Administration',uploaded_by:user.id,file_path:path,mime_type:file.type||null,size_bytes:file.size,is_published:v.pub==='on',is_premium:false});
      if(r.error)throw r.error;toast('Contenu ajouté');route()}catch(x){toast(x.message||'Échec',1)}};
}

const safeL=l=>/^(https?:\/\/|#\/|mailto:|tel:)/.test(String(l||''))?String(l):'';
async function contactLinks(){
  if(!db)return;const r=await q(db.from('contact_links').select('*').order('sort_order').order('id'));
  if(r.length&&$('#cls'))$('#cls').innerHTML='<h3>Autres contacts</h3><div class="card">'+r.map(x=>{const u=safeL(x.url);return `<p>${u?`<a href="${esc(u)}" target="_blank" rel="noopener"><b>${esc(x.label)}</b></a>`:`<b>${esc(x.label)}</b>`}${x.value?' : '+esc(x.value):''}</p>`}).join('')+'</div>';
}
let _rp=[];
const planMatches=p=>{const el=profile?.statut==='eleve',lv=el?profile.classe:'N'+profile?.niveau,cat=profile?.categorie||(el?null:'universite');
  return (p.statut==='tous'||p.statut===(el?'eleve':'etudiant'))&&(!p.categorie||p.categorie===cat)&&(!(p.levels||[]).length||p.levels.includes(lv))};
document.addEventListener('change',e=>{if(e.target&&e.target.id==='rps'&&window._payBox){const o=e.target.selectedOptions[0];$('#rpbox').innerHTML=window._payBox(+o.dataset.price)}});
// ---------- Version anglaise : traduction de l'interface (le tableau de bord reste en français) ----------
const SKIPT=new Set(['SCRIPT','STYLE','TEXTAREA']);
const admRoute=()=>/^#\/(admin|portfolio)/.test(location.hash);
function trText(n){
  const p=n.parentElement;if(!p||SKIPT.has(p.tagName)||p.closest('[data-notr]'))return;
  if(admRoute()&&p.closest('#app'))return;
  if(n.__fr===undefined)n.__fr=n.nodeValue;
  const t=tr(n.__fr);
  if(t!==n.nodeValue){if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.setAttribute('value',n.__fr.trim());n.nodeValue=t}
}
function trAttrs(e){
  if(!e.getAttribute||e.closest('[data-notr]')||(admRoute()&&e.closest('#app')))return;
  for(const a of['placeholder','title','aria-label','alt']){const v=e.getAttribute(a);if(v){const k='data-fr-'+a;if(!e.hasAttribute(k))e.setAttribute(k,v);const t=tr(e.getAttribute(k));if(t!==v)e.setAttribute(a,t)}}
}
function trTree(root){
  if(LANG!=='en'||!root)return;
  if(root.nodeType===3)return trText(root);
  if(root.nodeType!==1)return;
  trAttrs(root);root.querySelectorAll('[placeholder],[title],[aria-label],[alt]').forEach(trAttrs);
  const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;while(n=w.nextNode())trText(n);
}
$('#lng').textContent=LANG==='en'?'FR':'EN';$('#lng').onclick=()=>setLang(LANG==='en'?'fr':'en');
if(LANG==='en'){document.documentElement.lang='en';new MutationObserver(ms=>ms.forEach(x=>x.addedNodes.forEach(trTree))).observe(document.body,{childList:true,subtree:true});trTree(document.body)}

// ---------- Assimilés et discussions ----------
let _dc=null;
async function requestAssoc(id){const{error}=await db.rpc('request_association',{p_uid:id});error?toast(error.message,1):(toast('Demande envoyée'),R.reseau())}
async function decideAssoc(id,ok_){const{error}=await db.rpc('decide_association',{p_uid:id,accept:ok_});error?toast(error.message,1):(toast(ok_?'Vous êtes maintenant associés':'Demande refusée'),R.reseau())}
async function removeAssoc(id){if(!confirm('Mettre fin à cette association ?'))return;const{error}=await db.rpc('remove_association',{p_uid:id});error?toast(error.message,1):(toast('Association supprimée'),R.reseau())}
let _replyDraft='';
const replyDraftFor=nid=>{const n=_nt.find(x=>x.id===nid);return n?'↩ « '+String(n.title).slice(0,60)+' » ':''};
async function openDirect(id,nid){_replyDraft=nid?replyDraftFor(nid):'';const{data,error}=await db.rpc('open_chat',{p_uid:id});error?toast(error.message,1):location.hash='#/discussion/'+data}
async function openAdminChat(nid){_replyDraft=replyDraftFor(nid);const{data,error}=await db.rpc('open_admin_chat');error?toast(error.message,1):location.hash='#/discussion/'+data}
function quoteMsg(b){const i=$('#cs [name=body]');if(!i)return;i.value='↩ '+b.dataset.n+' : « '+b.dataset.t+' » ';i.focus()}
async function openProjectChat(pid){const{data,error}=await db.rpc('open_project_chat',{p_project:pid});error?toast(error.message,1):location.hash='#/discussion/'+data}
R.reseau=async()=>{
  if(need())return;if(!user)return loginCard('Assimilés');
  if(admin||!profile||!['eleve','etudiant'].includes(profile.statut))return set('<div class="card narrow"><h2>Assimilés</h2><p>Cette page est destinée aux élèves et aux étudiants.</p></div>');
  const ps=(await db.rpc('list_peers')).data||[],el=profile.statut==='eleve';
  const card=p=>{const u=avUrl(p.avatar_path),btn={none:`<button class="btn sm" onclick="requestAssoc('${p.id}')">S’associer</button>`,pending_out:'<span class="small">Demande envoyée</span>',pending_in:`<button class="btn sm" onclick="decideAssoc('${p.id}',true)">Accepter</button> <button class="btn sm danger" onclick="decideAssoc('${p.id}',false)">Refuser</button>`,accepted:`<button class="btn sm" onclick="openDirect('${p.id}')">Discuter</button> <button class="btn sm alt" onclick="removeAssoc('${p.id}')">Se dissocier</button>`}[p.assoc]||'';
    return `<div class="card pc" style="text-align:center"><div class="avl" style="margin:0 auto .5rem">${u?`<img src="${esc(u)}" alt="">`:`<b>${esc((p.full_name||'?')[0].toUpperCase())}</b>`}</div><h3>${esc(p.full_name)}</h3><p class="small">${p.statut==='eleve'?esc(p.classe||''):'Niveau '+p.niveau+(p.filiere?' · '+esc(p.filiere):'')}</p>${btn}</div>`};
  set(`<h2>Assimilés</h2><p>${el?'Voici les élèves de votre classe.':'Voici les étudiants de votre niveau.'} Cliquez sur « S’associer » : lorsque la demande est acceptée, vous pouvez discuter ensemble.</p><p class="small">Seuls votre nom, votre photo et votre classe ou niveau sont visibles par vos assimilés.</p><div class="row"><input id="pq" type="search" placeholder="Rechercher un membre…" aria-label="Rechercher"></div><div id="pr"></div>`);
  const draw=()=>{const k=toks($('#pq').value),f=ps.filter(p=>k.every(w=>norm(p.full_name).includes(w)));
    const sec=(t,a)=>a.length?`<h3>${t}</h3><div class="grid">${a.map(card).join('')}</div>`:'';
    $('#pr').innerHTML=sec('Demandes reçues',f.filter(p=>p.assoc==='pending_in'))+sec('Mes assimilés',f.filter(p=>p.assoc==='accepted'))+sec('Autres membres',f.filter(p=>p.assoc==='none'||p.assoc==='pending_out'))||'';
    if(!f.length)$('#pr').innerHTML='<p>Aucun autre membre de votre classe ou de votre niveau pour le moment.</p>'};
  $('#pq').oninput=draw;draw();
};
R.discussion=async id=>{
  if(need())return;if(!user)return loginCard('Discussion');id=+id;clearInterval(_dc);
  const c=((await db.rpc('my_chats')).data||[]).find(x=>x.id===id);
  if(!c&&!admin)return set('<div class="card narrow"><h2>Discussion</h2><p>Cette conversation n’est pas disponible.</p><a class="btn" href="#/messages">Retour à la messagerie</a></div>');
  set(`<a href="#/messages" class="small">Retour à la messagerie</a><h2>${esc(c?.title||'Discussion')}</h2><p><a class="btn sm alt" href="#/live">🔴 Programmer / rejoindre un LIVE</a></p><div id="cm" class="chatbox"></div><form id="cs" class="row"><input name="body" maxlength="1000" placeholder="Votre message…" autocomplete="off" required><button class="btn">Envoyer</button></form>`);
  const draw=async()=>{
    const box=$('#cm');if(!box){clearInterval(_dc);return}
    const ms=((await db.rpc('chat_messages_view',{p_chat:id})).data||[]).slice().reverse(),end=box.scrollTop+box.clientHeight>=box.scrollHeight-40||!box.dataset.init;
    box.innerHTML=ms.map(m=>`<div class="bubble ${m.sender===user.id?'me':''}"><b class="small">${m.sender===user.id?'Moi':esc(m.full_name)}</b> <span class="small">${dtt(m.created_at)}</span><p>${esc(m.body)}</p><button class="btn sm alt" data-n="${esc(m.sender===user.id?'Moi':m.full_name)}" data-t="${esc(m.body.slice(0,60))}" onclick="quoteMsg(this)">Répondre</button></div>`).join('')||'<p class="small">Aucun message. Écrivez le premier !</p>';
    if(end){box.scrollTop=box.scrollHeight;box.dataset.init=1}
    await db.rpc('mark_chat_read',{p_chat:id});loadNotifs(true)};
  if(_replyDraft){const i=$('#cs [name=body]');i.value=_replyDraft;_replyDraft='';i.focus()}
  await draw();
  _dc=setInterval(()=>{if(!location.hash.startsWith('#/discussion/'+id))clearInterval(_dc);else if(!document.hidden)draw()},8000);
  $('#cs').onsubmit=async e=>{e.preventDefault();const f=e.target,b=f.body.value.trim();if(!b)return;f.body.value='';const{error}=await db.rpc('send_chat_message',{p_chat:id,p_body:b});error?toast(error.message,1):draw()};
};

let _concAt=0,_concV=true;
async function concoursOn(force){if(!db)return true;if(!force&&Date.now()-_concAt<30000)return _concV;const r=await q(db.from('settings').select('*').eq('key','concours_visible'));_concV=r[0]?.value!=='0';_concAt=Date.now();return _concV}
async function concoursUi(){if(!db)return;if(await concoursOn())return;const p=$('#hcp');if(p)p.textContent='Inscrivez-vous aux cours de répétition.';const mc=$('#mc');if(mc)mc.remove()}
// ---------- Établissements à promouvoir ----------
const ETAB_KINDS=['École primaire','Collège','Lycée','Université','Institut supérieur','Centre de formation','Entreprise','Association','Autre'];
const actDates=a=>a.starts_on?(a.ends_on&&a.ends_on!==a.starts_on?'Du '+dt(a.starts_on)+' au '+dt(a.ends_on):'Le '+dt(a.starts_on)):'';
R.etablissements=async()=>{
  if(need())return;
  const es=await q(db.from('establishments').select('*').eq('is_active',true).order('sort_order').order('id'));
  set(`<h2>Établissements</h2><p>Découvrez les établissements partenaires et leurs activités.</p><div class="row"><input id="eq" type="search" placeholder="Rechercher un établissement…" aria-label="Rechercher"></div><div id="el" class="grid"></div>`);
  const draw=()=>{const k=toks($('#eq').value);$('#el').innerHTML=es.filter(x=>k.every(w=>norm([x.name,x.kind,x.description,x.address].join(' ')).includes(w))).map(x=>`<div class="card pc">${x.cover_path?`<img src="${esc(pub(x.cover_path))}" alt="" style="width:100%;height:140px;object-fit:cover;border-radius:8px;margin-bottom:.5rem">`:''}<div style="display:flex;gap:.6rem;align-items:center">${x.logo_path?`<img src="${esc(pub(x.logo_path))}" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);flex:none">`:''}<div><h3 style="margin:0">${esc(x.name)}</h3>${x.kind?`<span class="tag">${esc(x.kind)}</span>`:''}</div></div><p>${esc((x.description||'').slice(0,160))}${(x.description||'').length>160?'…':''}</p><a class="btn sm" href="#/etablissement/${x.id}">Voir les activités</a></div>`).join('')||'<p>Aucun établissement pour le moment.</p>'};
  $('#eq').oninput=draw;draw();
};
R.etablissement=async id=>{
  if(need())return;id=+id;
  const e=(await q(db.from('establishments').select('*').eq('id',id)))[0];
  if(!e||(!e.is_active&&!admin))return set('<div class="card"><p>Établissement introuvable.</p><a class="btn" href="#/etablissements">Retour aux établissements</a></div>');
  const acts=await q(db.from('establishment_activities').select('*').eq('est_id',id).eq('is_active',true).order('starts_on',{ascending:false}).order('id',{ascending:false}));
  const actRegs=user?await q(db.from('establishment_activity_participants').select('activity_id').eq('user_id',user.id)):[];const joinedActIds=new Set(actRegs.map(x=>x.activity_id));const followed=user?!!(await q(db.from('establishment_followers').select('est_id').eq('est_id',id).eq('user_id',user.id).limit(1)))[0]:false;
  const lives=await q(db.from('live_events').select('*').eq('establishment_id',id).order('starts_at',{ascending:false}).limit(30));
  const ph=digits(e.phone),site=safeL(e.website);
  set(`<a href="#/etablissements" class="small">Retour aux établissements</a>${e.cover_path?`<img src="${esc(pub(e.cover_path))}" alt="" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin:.5rem 0">`:''}
  <div style="display:flex;gap:.8rem;align-items:center">${e.logo_path?`<img src="${esc(pub(e.logo_path))}" alt="" style="width:64px;height:64px;border-radius:50%;object-fit:cover;border:2px solid var(--gold);flex:none">`:''}<div><h2 style="margin:0">${esc(e.name)}</h2>${e.kind?`<span class="tag">${esc(e.kind)}</span>`:''}</div></div>
  <p style="white-space:pre-line">${esc(e.description)}</p>${e.video_url?mediaEmbed(e.video_url):''}
  <div class="card">${e.address?`<p><b>Adresse :</b> ${esc(e.address)}</p>`:''}${e.phone?`<p><b>Téléphone :</b> <a href="tel:${esc(String(e.phone).replace(/\s/g,''))}">${esc(e.phone)}</a></p>`:''}${e.email?`<p><b>E-mail :</b> <a href="mailto:${esc(e.email)}">${esc(e.email)}</a></p>`:''}${site?`<p><b>Site web :</b> <a href="${esc(site)}" target="_blank" rel="noopener">${esc(e.website)}</a></p>`:''}${ph?`<a class="btn sm" target="_blank" rel="noopener" href="https://wa.me/237${ph}?text=${encodeURIComponent('Bonjour, je vous contacte depuis EFX STUDYPLACE.')}">Contacter sur WhatsApp</a>`:''}${user&&!admin?`<button class="btn sm" id="follow-est">S’abonner à cet établissement</button>`:''}</div>
  ${lives.length?'<h3 class="sep">🔴 Événements LIVE</h3><div class="grid">'+lives.map(ev=>'<div class="card"><span class="tag">'+(livePast(ev)?'Passé de '+liveAgo(ev):'Programmé')+'</span><h3>'+esc(ev.title)+'</h3><p>'+new Date(ev.starts_at).toLocaleString(LOC)+'</p>'+(livePast(ev)&&ev.replay_path?'<button class="btn sm" onclick="liveReplay('+ev.id+')">▶ Revivre</button>':(!livePast(ev)?'<button class="btn sm" onclick="liveOpenRoom('+ev.id+')">Rejoindre</button>':''))+'</div>').join('')+'</div>':''}
  <h3 class="sep">Recrutements et événements</h3><div id="est-recruitments" class="grid"></div>
  <h3 class="sep">Activités</h3><div class="grid">${acts.map(a=>`<div class="card pc">${a.image_path&&!(a.video_url||a.video_path)?`<img src="${esc(pub(a.image_path))}" alt="" style="width:100%;max-height:200px;object-fit:cover;border-radius:8px;margin-bottom:.5rem">`:''}${vidOf(a)}${actDates(a)?`<span class="tag">${actDates(a)}</span>`:''}<h3>${esc(a.title)}</h3><p style="white-space:pre-line">${esc(a.description)}</p>${safe(a.link)?`<a class="btn sm" href="${esc(safe(a.link))}" target="_blank" rel="noopener">En savoir plus</a>`:''}${user&&(sub||admin)?(joinedActIds.has(a.id)?'<span class="tag">Participation enregistrée</span>':(followed||admin?`<button class="btn sm" data-activity-participate="${a.id}">Participer</button>`:'<span class="small">Abonnez-vous à cet établissement pour participer.</span>')):user?'<a class="btn sm alt" href="#/abonnement">S’abonner pour participer</a>':'<a class="btn sm alt" href="#/connexion">Se connecter pour participer</a>'}</div>`).join('')||'<p>Aucune activité pour le moment.</p>'}</div>`);
  if($('#follow-est'))$('#follow-est').onclick=async()=>{if(!user||!sub)return toast('Connexion et abonnement actif requis',1);const r=await db.from('establishment_followers').upsert({est_id:id,user_id:user.id});if(r.error)return toast(r.error.message,1);const gr=(await q(db.from('discussion_groups').select('id').eq('group_type','establishment').eq('establishment_id',id)))[0];if(gr)await db.rpc('join_efx_group',{p_group:gr.id});toast('Vous suivez maintenant cet établissement');route()};
  $('#app').querySelectorAll('[data-activity-participate]').forEach(b=>b.onclick=async()=>{if(!user||(!sub&&!admin))return toast('Connexion et abonnement actif requis',1);const r=await db.from('establishment_activity_participants').insert({activity_id:+b.dataset.activityParticipate,user_id:user.id});if(r.error)return toast(r.error.message,1);b.disabled=true;b.textContent='Participation enregistrée';toast('Votre participation a été enregistrée')});
  const recr=await q(db.from('establishment_recruitments').select('*').eq('est_id',id).eq('status','open').order('created_at',{ascending:false}));const rb=$('#est-recruitments');if(rb)rb.innerHTML=recr.map(r=>`<div class="card"><h3>${esc(r.title)}</h3><p>${esc(r.description||'')}</p>${user&&sub?`<button class="btn sm" data-recruit-apply="${r.id}">Postuler</button>`:'<a class="btn sm" href="#/abonnement">S’abonner pour postuler</a>'}</div>`).join('')||'<p>Aucun recrutement ouvert.</p>';rb?.querySelectorAll('[data-recruit-apply]').forEach(b=>b.onclick=async()=>{const r=await db.from('establishment_recruitment_applications').insert({recruitment_id:+b.dataset.recruitApply,user_id:user.id});r.error?toast(r.error.message,1):toast('Candidature envoyée')});

};
let _eid=null;
async function etabAdmin(head){
  const e=(await q(db.from('establishments').select('*').eq('id',_eid)))[0];if(!e){_eid=null;return route()}
  const acts=await q(db.from('establishment_activities').select('*').eq('est_id',_eid).order('id',{ascending:false}));
  set(head+`<button class="btn sm alt" onclick="_eid=null;route()">Retour aux établissements</button><h3>${esc(e.name)} : activités</h3>
  <form id="ea" class="card"><h3>Ajouter une activité</h3><div class="fields"><label>Titre<input name="title" required></label><label>Date de début<input name="starts_on" type="date"></label><label>Date de fin<input name="ends_on" type="date"></label><label>Lien (facultatif)<input name="link" type="url" placeholder="https://…"></label></div><label>Description<textarea name="description" rows="3"></textarea></label><div class="fields"><label>Image (facultatif)<input type="file" name="image" accept="image/*"></label><label>Lien vidéo (YouTube ou .mp4, facultatif)<input name="video_url" type="url"></label><label>ou fichier vidéo (MP4 ou WebM, 50 Mo max)<input type="file" name="video" accept="video/mp4,video/webm"></label></div><button class="btn">Ajouter l’activité</button></form>
  ${tbl(acts.map(a=>({...a,dates:actDates(a),etat:a.is_active?'affichée':'masquée'})),['title','dates','etat'],a=>`<button class="btn sm alt" onclick="setField('establishment_activities',${a.id},'is_active',${!a.is_active})">${a.is_active?'Masquer':'Afficher'}</button> <button class="btn sm danger" onclick="del('establishment_activities',${a.id})">Supprimer</button>`)}`);
  $('#ea').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));
    try{const ip=v.image&&v.image.size?await upImg(v.image,'etab'):null,vp=v.video&&v.video.size?await upVideo(v.video):null;
      const{error}=await db.from('establishment_activities').insert({est_id:_eid,title:v.title.trim(),description:v.description||null,link:safeL(v.link)||null,starts_on:v.starts_on||null,ends_on:v.ends_on||null,image_path:ip,video_url:(v.video_url||'').trim()||null,video_path:vp});
      if(error)throw error;toast('Activité ajoutée');route()}catch(x){toast(x.message||'Échec',1)}};
}



async function adminDeleteUser(uid){
  if(!admin)return toast('Accès réservé à l’administrateur',1);
  if(!confirm('Supprimer définitivement ce compte et ses données associées ? Cette action est irréversible.'))return;
  const{error}=await db.rpc('admin_delete_user',{p_uid:uid});
  if(error)toast(error.message,1);else{toast('Compte supprimé');route()}
}
async function removeProjectMember(projectId,uid){
  if(!confirm('Retirer définitivement ce membre du projet ?'))return;
  const{error}=await db.rpc('remove_project_member',{p_project:projectId,p_uid:uid});
  if(error)toast(error.message,1);else{toast('Membre retiré du projet');route()}
}

// ===== Extensions demandées : Gestion, paramètres, recherche Google et LIVE =====
const GOOGLE_CSE_KEY=''; // Clé Google Programmable Search JSON API (à renseigner)
const GOOGLE_CSE_CX='';  // ID du moteur de recherche Google Programmable Search
const botWantsLinks=query=>/(\b(lien|liens|source|sources|url|adresse du site|site officiel|reference|référence|où lire|ou lire|où trouver|ou trouver|consulter|ouvrir la page|donne.*lien|envoie.*lien)\b)/i.test(String(query||''));
const botRemoveLinks=html=>String(html||'').replace(/<a\b[^>]*>([\s\S]*?)<\/a>/gi,'$1').replace(/<p class=\"small\">\s*(?:Source|Sources consultées|Résultats fournis)[\s\S]*?<\/p>/gi,'');
function botMediaHtml(media){
  if(!Array.isArray(media)||!media.length)return '';
  return '<div class="bot-generated-media">'+media.map((m,i)=>{
    const url=String(m.url||m.downloadUrl||'');if(!/^https:\/\//i.test(url)&&!/^data:(image|audio|video)\//i.test(url))return '';
    const type=String(m.type||m.mimeType||'').toLowerCase(),name=esc(m.name||('media-efx-'+(i+1))),safeUrl=esc(url);
    let preview='';
    if(type.includes('image')||/^data:image\//i.test(url))preview='<img src="'+safeUrl+'" alt="'+name+'" style="display:block;max-width:100%;height:auto;border-radius:12px;margin:.5rem 0">';
    else if(type.includes('video'))preview='<video controls playsinline style="display:block;max-width:100%;border-radius:12px;margin:.5rem 0"><source src="'+safeUrl+'"></video>';
    else if(type.includes('audio'))preview='<audio controls style="width:100%;margin:.5rem 0"><source src="'+safeUrl+'"></audio>';
    else preview='<p class="small">'+name+'</p>';
    return '<div class="card" style="margin:.6rem 0">'+preview+'<button type="button" class="btn sm bot-media-download" data-media-url="'+safeUrl+'" data-media-name="'+name+'">⬇️ Télécharger</button></div>';
  }).join('')+'</div>';
}
async function botDownloadMedia(url,name,button){
  try{const r=await fetch(url);if(!r.ok)throw new Error('Téléchargement indisponible');const blob=await r.blob(),a=document.createElement('a'),u=URL.createObjectURL(blob);a.href=u;a.download=name||'media-efx';document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1500)}
  catch(e){const a=document.createElement('a');a.href=url;a.target='_blank';a.rel='noopener';a.download=name||'media-efx';a.click();toast('Si le téléchargement ne démarre pas, ouvre le média puis utilise Enregistrer.',1)}
}
function botFollowupHtml(query){
  const q=String(query||'').trim(),topic=q.length>65?q.slice(0,62)+'…':q;
  const suggestions=[`Peux-tu approfondir : ${topic} ?`,`Peux-tu me donner un exemple pratique sur ce sujet ?`,`Quelles sont les prochaines étapes à suivre ?`];
  return '<div class="small" style="margin-top:.8rem"><b>Pour continuer :</b></div><div class="chips">'+suggestions.map(x=>'<button type="button" data-q="'+esc(x)+'">'+esc(x)+'</button>').join('')+'</div>';
}
async function geminiSearchAnswer(query,includeLinks=false){
  if(!db?.functions?.invoke)return null;
  try{
    const {data,error}=await db.functions.invoke(CFG.chatFunction,{body:{question:query,includeSources:!!includeLinks,requestMedia:/\b(image|illustration|dessin|schéma|schema|photo|visuel)\b/i.test(query)}});
    if(error||!data?.answer)return null;
    const sources=Array.isArray(data.sources)?data.sources:[];
    return '<p>'+esc(data.answer).replace(/\n/g,'<br>')+'</p>'+botMediaHtml(data.media)+(includeLinks&&sources.length?'<div class="card"><b>Sources et liens</b>'+sources.map(x=>'<p><a target="_blank" rel="noopener" href="'+esc(x.url)+'">'+esc(x.title||x.url)+'</a></p>').join('')+'</div>':'');
  }catch(e){return null}
}
async function googleSearchAnswer(query,includeLinks=false){
  if(!GOOGLE_CSE_KEY||!GOOGLE_CSE_CX)return null;
  try{
    const url='https://www.googleapis.com/customsearch/v1?key='+encodeURIComponent(GOOGLE_CSE_KEY)+'&cx='+encodeURIComponent(GOOGLE_CSE_CX)+'&q='+encodeURIComponent(query)+'&num=5';
    const res=await fetch(url);if(!res.ok)throw new Error('Recherche Google indisponible ('+res.status+')');
    const data=await res.json(),items=data.items||[];
    if(!items.length)return '<p>Aucun résultat Google pertinent trouvé.</p>'+(includeLinks?'<a target="_blank" rel="noopener" href="'+gUrl(query)+'">Ouvrir les résultats Google</a>':'');
    return items.slice(0,5).map(x=>'<div class="card" style="padding:.65rem;margin:.45rem 0"><b>'+esc(x.title)+'</b><p>'+esc(x.snippet||'')+'</p>'+(includeLinks?'<a target="_blank" rel="noopener" href="'+esc(x.link)+'">Consulter la source</a>':'')+'</div>').join('');
  }catch(e){return '<p>La recherche Google a échoué : '+esc(e.message)+'</p><a target="_blank" rel="noopener" href="'+gUrl(query)+'">Ouvrir Google</a>'}
}
const _askBase=ask;
ask=async function(qs){
  const t=String(qs||'').trim();
  if(!t)return;
  const n=nz(t),includeLinks=botWantsLinks(t),known=small(n)||calc(t)||conv(n)||dateq(n)||capital(n)||match(t);
  if(known){await _askBase(t);const last=$('#em').lastElementChild;if(last&&last.classList.contains('b')){if(!includeLinks)last.innerHTML=botRemoveLinks(last.innerHTML);last.insertAdjacentHTML('beforeend',botFollowupHtml(t))}return}
  addMsg('u',esc(t));
  const el=addMsg('b','Je prépare une réponse…');
  const result=await geminiSearchAnswer(t,includeLinks)||await googleSearchAnswer(t,includeLinks);
  if(result){
    el.innerHTML=result+botFollowupHtml(t);
    if(db)db.from('chat_logs').insert({user_id:user?.id??null,question:t.slice(0,500),answer:el.innerText.slice(0,800),matched:true}).then(()=>{},()=>{});
  }else{
    const w=await wiki(t);
    el.innerHTML=(w?'<b>'+esc(w.title)+'</b><p>'+esc(w.text)+'</p>':'')+
      (includeLinks&&w?.url?'<p><a target="_blank" rel="noopener" href="'+esc(w.url)+'">Lire la source Wikipédia</a></p>':'')+
      '<p>La recherche approfondie est momentanément indisponible. Réessayez un peu plus tard.</p>'+
      (includeLinks?'<a target="_blank" rel="noopener" href="'+gUrl(t)+'">Consulter Google</a>':'')+botFollowupHtml(t);
  }
  $('#em').scrollTop=$('#em').scrollHeight;
};
$('#em').addEventListener('click',e=>{const b=e.target.closest('.bot-media-download');if(b){e.preventDefault();botDownloadMedia(b.dataset.mediaUrl,b.dataset.mediaName,b)}});

// Les liens Gestion, Live et Paramètres ainsi que les icônes sont intégrés directement à nav().
R.parametres=()=>{
  const logged=user?'<a class="btn" href="#/compte">👤 Mon compte</a> <button class="btn alt" id="logout-settings">Se déconnecter</button>':
    '<a class="btn" href="#/connexion">🔐 Se connecter</a> <a class="btn alt" href="#/inscription">📝 S’inscrire</a>';
  set('<h2>⚙️ Paramètres</h2><div class="grid">'+
    '<div class="card"><h3>👤 Compte</h3><p>Accéder à votre espace personnel ou à la création de compte.</p>'+logged+'</div>'+
    '<div class="card"><h3>✉️ Contact</h3><p>Nous écrire ou consulter nos coordonnées.</p><a class="btn" href="#/contact">Ouvrir Contact</a></div>'+
    '<div class="card"><h3>ℹ️ À propos</h3><p>Informations sur EFX STUDYPLACE.</p><a class="btn" href="#/apropos">À propos</a></div>'+
    '<div class="card"><h3>🎨 Thème</h3><p>Choisir l’apparence du site.</p><div class="row"><button class="btn alt" id="set-light">☀️ Clair</button><button class="btn alt" id="set-dark">🌙 Sombre</button></div></div>'+
    '<div class="card"><h3>🌐 Langue</h3><p>Choisir la langue de l’interface.</p><div class="row"><button class="btn alt" id="set-fr">🇫🇷 Français</button><button class="btn alt" id="set-en">🇬🇧 English</button></div></div></div>');
  $('#set-light').onclick=()=>{localStorage.setItem('efx_theme','light');document.documentElement.dataset.theme='light';drawTheme();toast('Thème clair activé')};
  $('#set-dark').onclick=()=>{localStorage.setItem('efx_theme','dark');document.documentElement.dataset.theme='dark';drawTheme();toast('Thème sombre activé')};
  $('#set-fr').onclick=()=>setLang('fr');$('#set-en').onclick=()=>setLang('en');
  if($('#logout-settings'))$('#logout-settings').onclick=async()=>{await db.auth.signOut();location.hash='#/accueil'};
};

// Analyse OCR du tableau académique et génération du planning hebdomadaire personnel.
const G_DAYS=['Lundi','Mardi','Mercredi','Jeudi','Vendredi','Samedi','Dimanche'];
const G_DAY_ALIASES={'lun':'Lundi','lundi':'Lundi','mon':'Lundi','monday':'Lundi','mar':'Mardi','mardi':'Mardi','tue':'Mardi','tuesday':'Mardi','mer':'Mercredi','mercredi':'Mercredi','wed':'Mercredi','wednesday':'Mercredi','jeu':'Jeudi','jeudi':'Jeudi','thu':'Jeudi','thursday':'Jeudi','ven':'Vendredi','vendredi':'Vendredi','fri':'Vendredi','friday':'Vendredi','sam':'Samedi','samedi':'Samedi','sat':'Samedi','saturday':'Samedi','dim':'Dimanche','dimanche':'Dimanche','sun':'Dimanche','sunday':'Dimanche'};
const G_DURATIONS=[15,30,45,60,75,90,120,150,180,240];
const gLocalDate=()=>{const d=new Date(Date.now()-new Date().getTimezoneOffset()*60000);return d.toISOString().slice(0,10)};
function gTime(s){const m=String(s||'').match(/([01]?\d|2[0-3])\s*[h:]\s*([0-5]\d)?/i);return m?String(+m[1]).padStart(2,'0')+':'+String(m[2]||'00').padStart(2,'0'):null}
function gMin(t){const a=String(t||'00:00').split(':').map(Number);return a[0]*60+(a[1]||0)}
function minsToTime(n){return String(Math.floor(n/60)).padStart(2,'0')+':'+String(n%60).padStart(2,'0')}
function parseScheduleText(text){
  const lines=String(text||'').split(/\r?\n/).map(x=>x.trim()).filter(Boolean),out=[];
  // Cas d'un tableau OCR : première ligne = jours, première colonne = créneaux horaires.
  if(lines.length>1){
    const header=lines[0].split(/\t+|\s{2,}/).map(x=>x.trim()).filter(Boolean);
    const dayCols=header.map((v,i)=>({i,day:G_DAY_ALIASES[v.toLowerCase().replace(/[.:]/g,'')]})).filter(x=>x.day);
    if(dayCols.length>=2){
      for(const line of lines.slice(1)){
        const cells=line.split(/\t+|\s{2,}/).map(x=>x.trim());
        const range=(cells[0]||'').match(/([01]?\d|2[0-3])\s*[h:]\s*([0-5]\d)?\s*[-–àa]\s*([01]?\d|2[0-3])\s*[h:]\s*([0-5]\d)?/i);
        if(!range)continue;
        const start=gTime(range[1]+'h'+(range[2]||'00')),end=gTime(range[3]+'h'+(range[4]||'00'));
        if(!start||!end||start>=end)continue;
        dayCols.forEach(c=>{const label=cells[c.i]||'';if(label&& !/^(?:-|—|\.)$/i.test(label))out.push({day:c.day,start,end,label:'Occupé'})});
      }
    }
  }
  // Repli pour OCR sous forme de lignes : Jour, heure de début, heure de fin, matière.
  if(!out.length)lines.forEach(line=>{
    const s=line.replace(/\s+/g,' ').trim(),key=Object.keys(G_DAY_ALIASES).sort((a,b)=>b.length-a.length).find(k=>new RegExp('(^|\\b)'+k+'(\\b|$)','i').test(s));
    const times=[...s.matchAll(/\b([01]?\d|2[0-3])\s*[h:]\s*([0-5]\d)?\b/gi)].map(m=>String(+m[1]).padStart(2,'0')+':'+String(m[2]||'00').padStart(2,'0'));
    if(key&&times.length>=2&&times[0]<times[1])out.push({day:G_DAY_ALIASES[key],start:times[0],end:times[1],label:'Occupé'});
  });
  return out;
}
async function ocrSchedule(file){
  if(!file)throw new Error('Sélectionnez un scan ou un fichier PDF.');
  if(!window.Tesseract)await new Promise((ok_,ko)=>{const s=document.createElement('script');s.src='https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js';s.onload=ok_;s.onerror=ko;document.head.appendChild(s)});
  const images=[];
  if(file.type==='application/pdf'){
    if(!window.pdfjsLib)await new Promise((ok_,ko)=>{const s=document.createElement('script');s.src='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';s.onload=ok_;s.onerror=ko;document.head.appendChild(s)});
    pdfjsLib.GlobalWorkerOptions.workerSrc='https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    const bytes=await file.arrayBuffer(),pdf=await pdfjsLib.getDocument({data:bytes}).promise;
    for(let i=1;i<=Math.min(pdf.numPages,8);i++){const page=await pdf.getPage(i),vp=page.getViewport({scale:2}),c=document.createElement('canvas');c.width=vp.width;c.height=vp.height;await page.render({canvasContext:c.getContext('2d'),viewport:vp}).promise;images.push(c)}
  }else if(file.type.startsWith('image/'))images.push(file);else throw new Error('Formats acceptés : image JPG/PNG/WebP ou PDF.');
  let textOut='';for(const im of images){const r=await Tesseract.recognize(im,LANG==='en'?'eng':'fra');textOut+='\n'+r.data.text}
  return textOut.trim();
}
function gNormalizeChores(list){return (Array.isArray(list)?list:[]).map((x,i)=>({id:x.id||('task-'+(i+1)+'-'+Math.random().toString(36).slice(2,8)),label:String(x.label||''),days:Array.isArray(x.days)?x.days.filter(d=>G_DAYS.includes(d)):(G_DAYS.includes(x.day)?[x.day]:[]),minutes:G_DURATIONS.includes(+x.minutes)?+x.minutes:30,priority:Math.max(1,Number(x.priority)||i+1)})).filter(x=>x.label)}
function gTaskFields(list){
  return list.map((t,i)=>{const days=Array.isArray(t.days)?t.days:(t.day?[t.day]:[]);return `<div class="card gtask" data-task="${i}" data-id="${esc(t.id||'')}" style="margin:.5rem 0"><h4>Tâche ${i+1}</h4><label>Intitulé<input class="g-label" required maxlength="140" value="${esc(t.label||'')}" placeholder="Ex. Nettoyer la chambre"></label><label>Jours d’exécution<select class="g-day" multiple size="3" title="Maintenez Ctrl ou Cmd pour choisir plusieurs jours">${G_DAYS.map(d=>`<option value="${d}" ${days.includes(d)?'selected':''}>${d}</option>`).join('')}</select><span class="small">Aucun jour sélectionné = tâche quotidienne. Maintenez Ctrl (Windows) ou Cmd (Mac) pour plusieurs jours.</span></label><div class="fields"><label>Durée<select class="g-duration">${G_DURATIONS.map(m=>`<option value="${m}" ${+t.minutes===m?'selected':''}>${m<60?m+' minutes':(m%60?Math.floor(m/60)+' h '+m%60+' min':m/60+' heure(s)')}</option>`).join('')}</select></label><label>Priorité<select class="g-priority">${list.map((_,j)=>`<option value="${j+1}" ${+t.priority===j+1?'selected':''}>${j+1}${j===0?' (la plus élevée)':''}</option>`).join('')}</select></label></div></div>`}).join('');
}
function gCollectTasks(){return [...document.querySelectorAll('.gtask')].map((el,i)=>{if(!el.dataset.id)el.dataset.id='task-'+(i+1)+'-'+Math.random().toString(36).slice(2,8);return{id:el.dataset.id,label:el.querySelector('.g-label').value.trim(),days:[...el.querySelector('.g-day').selectedOptions].map(x=>x.value),minutes:+el.querySelector('.g-duration').value,priority:+el.querySelector('.g-priority').value}}).filter(x=>x.label).sort((a,b)=>a.priority-b.priority)}
function gBuildWeek(plan){
  const events=[];
  for(const day of G_DAYS){
    const classes=plan.sl.filter(x=>x.day===day).map(x=>({...x,start:x.start,end:x.end,kind:'academic'})).sort((a,b)=>a.start.localeCompare(b.start));
    const school=classes.map(c=>({day,start:minsToTime(Math.max(0,gMin(c.start)-45)),end:c.start,label:'Aller à l’école',kind:'school',priority:0}));
    const busy=[...classes,...school].sort((a,b)=>a.start.localeCompare(b.start));
    const free=[];let cursor=gMin(plan.start),finish=gMin(plan.end);
    for(const b of busy){const a=gMin(b.start),z=gMin(b.end);if(a>cursor)free.push([cursor,a]);cursor=Math.max(cursor,z)}if(cursor<finish)free.push([cursor,finish]);
    const tasks=plan.ch.filter(t=>!t.days?.length||t.days.includes(day)).sort((a,b)=>a.priority-b.priority);
    tasks.forEach(t=>{let placed=false;for(let i=0;i<free.length;i++){const [a,z]=free[i];if(z-a>=t.minutes){const ev={id:t.id,day,start:minsToTime(a),end:minsToTime(a+t.minutes),label:t.label,kind:'chore',priority:t.priority,minutes:t.minutes};events.push(ev);free[i]=[a+t.minutes,z];placed=true;break}}if(!placed)events.push({id:t.id,day,start:'',end:'',label:t.label,kind:'unscheduled',priority:t.priority,minutes:t.minutes})});
    busy.forEach(b=>events.push({...b,day,kind:b.kind}));
  }
  return events;
}
function gWeekRows(events,start,end){
  const bounds=new Set([gMin(start),gMin(end)]);events.filter(e=>e.start&&e.end).forEach(e=>{bounds.add(gMin(e.start));bounds.add(gMin(e.end))});
  const sorted=[...bounds].sort((a,b)=>a-b);return sorted.slice(0,-1).map((a,i)=>({a,b:sorted[i+1]})).filter(x=>x.b>x.a);
}
R.gestion=async()=>{
  if(need())return;if(!user)return loginCard('Agenda');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
  let saved=(await q(db.from('time_plans').select('*').eq('user_id',user.id).limit(1)))[0]||{slots:[],chores:[],agenda_state:{},day_start:'06:00',day_end:'22:00'};
  let agendaState=saved.agenda_state&&typeof saved.agenda_state==='object'?saved.agenda_state:{};
  const slots=Array.isArray(saved.slots)?saved.slots:[],chores=gNormalizeChores(saved.chores);
  set('<h2>🗓️ Agenda</h2><p>Importez votre emploi du temps scolaire ou académique. Le scan sert à relever uniquement les créneaux occupés. Les espaces libres seront utilisés pour organiser vos tâches ménagères.</p><div class="row" style="margin:.8rem 0"><button type="button" class="btn sm" id="agenda-config-tab">Configurer mon agenda</button><button type="button" class="btn sm alt" id="agenda-track-tab">Suivre mon agenda</button></div><div id="agenda-config">'+ 
    '<form id="gform" class="card"><h3>1. Emploi du temps académique</h3><label>Scan de l’emploi du temps (image ou PDF)<input type="file" name="scan" accept="image/*,application/pdf"></label><button type="button" class="btn alt" id="gocr">🔎 Analyser le scan</button><p class="small">Vérifiez les créneaux détectés. Pour un tableau, la première ligne doit contenir les jours et la première colonne les horaires. Seules les cases occupées doivent être conservées.</p><label>Créneaux occupés détectés / corrigés<textarea id="gtext" rows="8" placeholder="Lundi 08h00 10h00 Occupé">'+slots.map(x=>x.day+' '+x.start+' '+x.end+' '+(x.label||'Occupé')).join('\n')+'</textarea></label><div class="fields"><label>Début de journée<input id="gstart" type="time" value="'+esc(saved.day_start||'06:00')+'"></label><label>Fin de journée<input id="gend" type="time" value="'+esc(saved.day_end||'22:00')+'"></label></div><hr><h3>2. Tâches ménagères</h3><label>Combien de tâches ménagères souhaitez-vous programmer ?<input id="gcount" type="number" min="1" max="30" value="'+Math.max(1,chores.length||1)+'" required></label><button type="button" class="btn alt" id="gcreate">Préparer les tâches</button><div id="gtasks">'+gTaskFields(chores.length?chores:[{label:'',day:'',minutes:30,priority:1}])+'</div><button type="button" class="btn" id="gsave">Enregistrer mon emploi du temps</button> <button type="button" class="btn alt" id="gmake">Générer le planning PDF</button></form><div id="gpreview"></div></div><div id="agenda-follow" hidden><div class="card" style="margin-top:1rem"><h3>Suivre mon agenda</h3><p>Consultez les tâches du jour, cochez celles qui sont réalisées et reprogrammez celles qui ne le sont pas.</p><label>Date du suivi<input id="atrack-date" type="date" value="'+gLocalDate()+'"></label><div id="atrack-progress"></div><div id="atrack-list"></div></div></div>');
  let scanFile=null;$('#gform [name=scan]').onchange=e=>scanFile=e.target.files[0]||null;
  $('#gocr').onclick=async()=>{try{if(!scanFile)return toast('Choisissez d’abord votre scan',1);$('#gocr').disabled=true;$('#gocr').textContent='Analyse OCR en cours…';const t=await ocrSchedule(scanFile);$('#gtext').value=t;const parsed=parseScheduleText(t);toast(parsed.length+' créneau(x) occupé(s) détecté(s). Vérifiez les résultats.');}catch(e){toast(e.message||'Échec OCR',1)}finally{$('#gocr').disabled=false;$('#gocr').textContent='🔎 Analyser le scan'}};
  $('#gcreate').onclick=()=>{const n=+$('#gcount').value;if(!Number.isInteger(n)||n<1||n>30)return toast('Choisissez un nombre de tâches entre 1 et 30.',1);const old=gCollectTasks();const list=Array.from({length:n},(_,i)=>old[i]||{label:'',day:'',minutes:30,priority:i+1});list.forEach((t,i)=>t.priority=i+1);$('#gtasks').innerHTML=gTaskFields(list)};
  const getPlan=()=>{const sl=parseScheduleText($('#gtext').value),ch=gCollectTasks(),n=+$('#gcount').value;if(!Number.isInteger(n)||n<1||n>30)throw new Error('Précisez le nombre de tâches ménagères.');if(ch.length!==n)throw new Error('Renseignez le nom des '+n+' tâches ménagères.');if(new Set(ch.map(x=>x.priority)).size!==n||ch.some(x=>x.priority<1||x.priority>n))throw new Error('Chaque priorité doit être unique et comprise entre 1 et '+n+'.');if(!sl.length)throw new Error('Aucun créneau occupé détecté. Corrigez le texte au format « Lundi 08h00 10h00 Occupé ».');const start=$('#gstart').value||'06:00',end=$('#gend').value||'22:00';if(start>=end)throw new Error('La fin de journée doit être après le début.');return{sl,ch,start,end}};
  async function savePlan(p){let path=saved.scan_path||null;if(scanFile){const ext=scanFile.name.split('.').pop().toLowerCase(),dest=user.id+'/'+Date.now()+'.'+ext;const u=await db.storage.from('planning').upload(dest,scanFile,{upsert:true});if(u.error)throw u.error;path=dest}const{error}=await db.from('time_plans').upsert({user_id:user.id,slots:p.sl,chores:p.ch,day_start:p.start,day_end:p.end,scan_path:path,agenda_state:agendaState,updated_at:new Date().toISOString()});if(error)throw error;saved={...saved,scan_path:path,slots:p.sl,chores:p.ch,day_start:p.start,day_end:p.end};toast('Emploi du temps enregistré');}
  $('#gsave').onclick=async()=>{try{const p=getPlan();await savePlan(p)}catch(x){toast(x.message,1)}};
  $('#gmake').onclick=async()=>{try{const p=getPlan();await savePlan(p);const events=gBuildWeek(p),rows=gWeekRows(events,p.start,p.end);const cell=(day,row)=>{const ev=events.find(e=>e.day===day&&e.start&&gMin(e.start)<=row.a&&gMin(e.end)>=row.b);if(!ev)return '';return ev.kind==='academic'?'Cours : '+ev.label:ev.kind==='school'?'Aller à l’école':ev.kind==='chore'?'P'+ev.priority+' · '+ev.label:''};
    $('#gpreview').innerHTML='<div class="card"><h3>Planning personnel hebdomadaire</h3><div class="tw"><table><thead><tr><th>Créneau horaire</th>'+G_DAYS.map(d=>'<th>'+d+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr><th>'+minsToTime(r.a)+'–'+minsToTime(r.b)+'</th>'+G_DAYS.map(d=>'<td>'+esc(cell(d,r))+'</td>').join('')+'</tr>').join('')+'</tbody></table></div><p class="small">Les tâches sont placées dans les créneaux libres selon leur priorité. Une tâche sans jour est répétée chaque jour. Les tâches sans créneau disponible sont signalées dans le PDF.</p></div>';
    if(!window.jspdf?.jsPDF)throw new Error('Module PDF indisponible, rechargez la page.');const doc=new jspdf.jsPDF({orientation:'landscape',unit:'mm',format:'a4'}),W=doc.internal.pageSize.getWidth(),left=8,top=38,tableW=W-16,timeW=23,dayW=(tableW-timeW)/7,rowH=8;
    // En-tête institutionnel avec logo de la plateforme et présentation courte.
    try{const logo=new Image();logo.src='MyLogo.jpg';await new Promise((resolve,reject)=>{logo.onload=resolve;logo.onerror=reject});const cv=document.createElement('canvas');cv.width=logo.naturalWidth||logo.width;cv.height=logo.naturalHeight||logo.height;cv.getContext('2d').drawImage(logo,0,0);doc.addImage(cv.toDataURL('image/jpeg',.9),'JPEG',left,5,19,19)}catch(e){console.warn('Logo indisponible pour le PDF',e)}
    doc.setFont('helvetica','bold');doc.setFontSize(17);doc.text('EFX STUDYPLACE',31,11);doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text('Plateforme numérique de révision, d’études et d’approfondissement.',31,16);doc.text('Cours · Formations · Agenda · Accompagnement scolaire et universitaire',31,21);doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text('EMPLOI DU TEMPS PERSONNEL',W/2,29,{align:'center'});doc.setFont('helvetica','normal');doc.setFontSize(8);doc.text('Planning hebdomadaire · Généré le '+new Date().toLocaleDateString(LOC),W/2,34,{align:'center'});
    let y=top;const drawRow=(label,values,header=false)=>{if(y+rowH>doc.internal.pageSize.getHeight()-10){doc.addPage();y=15}doc.setFontSize(header?8:7);doc.setDrawColor(80);doc.setLineWidth(.2);let x=left;const widths=[timeW,...Array(7).fill(dayW)];[label,...values].forEach((v,i)=>{doc.rect(x,y,widths[i],rowH);const lines=doc.splitTextToSize(String(v||''),widths[i]-2).slice(0,2);doc.text(lines,x+1,y+(lines.length>1?3:5));x+=widths[i]}) ;y+=rowH};
    drawRow('HORAIRES',G_DAYS,true);rows.forEach(r=>drawRow(minsToTime(r.a)+'–'+minsToTime(r.b),G_DAYS.map(d=>cell(d,r))));
    const unscheduled=events.filter(e=>e.kind==='unscheduled');if(unscheduled.length){if(y+20>doc.internal.pageSize.getHeight()-8){doc.addPage();y=15}y+=5;doc.setFontSize(9);doc.text('Tâches à reprogrammer (aucun créneau libre suffisant) :',left,y);y+=5;unscheduled.sort((a,b)=>a.priority-b.priority).forEach(t=>{doc.text('Priorité '+t.priority+' · '+t.day+' : '+t.label,left,y);y+=4})}
    doc.save('efx-studyplace-planning-personnel.pdf');
  }catch(x){toast(x.message,1)}};
  function dateDay(date){const d=new Date(date+'T12:00:00');return G_DAYS[(d.getDay()+6)%7]}
  function dayTasks(date,plan){const day=dateDay(date),events=gBuildWeek(plan);const base=events.filter(e=>e.kind==='chore'&&e.day===day&&!['moved'].includes(agendaState[date]?.[e.id]?.status));const ids=new Set(base.map(e=>e.id));const moved=plan.ch.filter(t=>!ids.has(t.id)&&agendaState[date]?.[t.id]?.date===date&&agendaState[date]?.[t.id]?.status!=='done').map(t=>({id:t.id,day,start:agendaState[date][t.id].start||'',end:agendaState[date][t.id].end||'',label:t.label,kind:'chore',priority:t.priority,minutes:t.minutes}));return [...base,...moved].map(e=>{const override=agendaState[date]?.[e.id]||{};return {...e,...override,originalDay:day,task:plan.ch.find(t=>t.id===e.id)}})}
  async function persistAgenda(){const r=await db.from('time_plans').update({agenda_state:agendaState,updated_at:new Date().toISOString()}).eq('user_id',user.id);if(r.error)throw r.error;saved.agenda_state=agendaState}
  async function drawTracker(){const date=$('#atrack-date').value||gLocalDate();let plan={sl:parseScheduleText($('#gtext').value),ch:gCollectTasks(),start:$('#gstart').value||'06:00',end:$('#gend').value||'22:00'};if(!plan.sl.length)plan.sl=slots; if(!plan.ch.length)plan.ch=chores;const tasks=dayTasks(date,plan);const box=$('#atrack-list');if(!tasks.length){$('#atrack-progress').innerHTML='<p>Aucune tâche ménagère programmée pour cette date.</p>';box.innerHTML='';return}const done=tasks.filter(t=>agendaState[date]?.[t.id]?.status==='done').length;$('#atrack-progress').innerHTML=`<div class="card"><b>Progression du ${new Date(date+'T12:00:00').toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long'})} : ${done}/${tasks.length}</b><div style="height:12px;background:var(--line);border-radius:20px;overflow:hidden"><div style="height:100%;width:${Math.round(done/tasks.length*100)}%;background:var(--ok)"></div></div><p class="small">${Math.round(done/tasks.length*100)} % des tâches réalisées</p></div>`;
    box.innerHTML=tasks.map(t=>{const st=agendaState[date]?.[t.id]||{},isDone=st.status==='done';return `<div class="card"><label style="display:flex;align-items:center;gap:.6rem"><input type="checkbox" data-done="${esc(t.id)}" ${isDone?'checked':''}> <b>${esc(t.label)}</b></label><p class="small">${esc(t.start||'À reprogrammer')} ${t.end?'– '+esc(t.end):''} · Priorité ${t.priority} · <b>${isDone?'Réalisée':'Non réalisée'}</b></p><div class="fields"><label>Reprogrammer au jour<input type="date" data-move-date="${esc(t.id)}" value="${esc(st.date||date)}"></label><label>Début souhaité<input type="time" data-move-time="${esc(t.id)}" value="${esc(st.start||t.start||'08:00')}"></label><button class="btn sm alt" data-move="${esc(t.id)}">Décaler / reprogrammer</button></div></div>`}).join('');
    box.querySelectorAll('[data-done]').forEach(el=>el.onchange=async()=>{agendaState[date]=agendaState[date]||{};agendaState[date][el.dataset.done]={...(agendaState[date][el.dataset.done]||{}),status:el.checked?'done':'pending'};try{await persistAgenda();await drawTracker()}catch(e){toast(e.message,1)}});
    box.querySelectorAll('[data-move]').forEach(el=>el.onclick=async()=>{const id=el.dataset.move,d=box.querySelector(`[data-move-date="${id}"]`).value,t=box.querySelector(`[data-move-time="${id}"]`).value,task=tasks.find(x=>x.id===id);if(!d||!t)return toast('Précisez le jour et l’heure de reprogrammation.',1);const start=gMin(t),end=minsToTime(start+(task.minutes||30));agendaState[d]=agendaState[d]||{};agendaState[d][id]={...(agendaState[d][id]||{}),status:'pending',date:d,start:t,end};if(d!==date){agendaState[date]=agendaState[date]||{};agendaState[date][id]={...(agendaState[date][id]||{}),status:'moved',movedTo:d}}try{await persistAgenda();$('#atrack-date').value=d;await drawTracker();toast('Tâche reprogrammée')}catch(e){toast(e.message,1)}});
  }
  $('#atrack-date').onchange=drawTracker;$('#gsave').addEventListener('click',()=>setTimeout(drawTracker,200));$('#gmake').addEventListener('click',()=>setTimeout(drawTracker,300));
  $('#agenda-config-tab').onclick=()=>{$('#agenda-config').hidden=false;$('#agenda-follow').hidden=true;$('#agenda-config-tab').classList.remove('alt');$('#agenda-track-tab').classList.add('alt')};
  $('#agenda-track-tab').onclick=async()=>{try{const p=getPlan();await savePlan(p)}catch(e){if(!chores.length)return toast(e.message,1)}$('#agenda-config').hidden=true;$('#agenda-follow').hidden=false;$('#agenda-config-tab').classList.add('alt');$('#agenda-track-tab').classList.remove('alt');await drawTracker()};
  await drawTracker();
};

// Gestion des événements LIVE : salle Jitsi, invitations acceptées/refusées et rediffusion déposée.
function livePast(e){return new Date(e.ends_at||new Date(new Date(e.starts_at).getTime()+60*60000))<new Date()}
function liveAgo(e){const h=Math.max(0,Math.floor((Date.now()-new Date(e.ends_at||e.starts_at).getTime())/3600000));return h<24?h+' heure(s)':Math.floor(h/24)+' jour(s)'}
let efxLiveCall=null;
function liveRoomShell(title){
  let el=document.getElementById('efx-live-room');if(!el){el=document.createElement('section');el.id='efx-live-room';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.innerHTML='<div class="live-head"><div><h2 id="live-room-title">Salle LIVE EFX</h2><div id="live-room-state" class="live-state">Connexion…</div></div><button type="button" class="btn sm alt" onclick="liveLeaveRoom()">Fermer</button></div><div id="live-room-videos" class="live-videos"></div><div class="live-controls"><button id="live-mic" type="button" class="active" onclick="liveToggleMic()">🎙 Micro activé</button><button id="live-cam" type="button" class="active" onclick="liveToggleCam()">📷 Caméra activée</button><button id="live-share" type="button" onclick="liveToggleShare()">🖥 Partager l’écran</button><button id="live-hand" type="button" onclick="liveRaiseHand()">✋ Lever la main</button><button id="live-record" type="button" onclick="liveToggleRecord()" hidden>⏺ Enregistrer</button><button type="button" class="end" onclick="liveLeaveRoom()">☎ Quitter</button></div><div class="live-tools"><section class="live-panel"><h3>Participants <span id="live-count">(1)</span></h3><div id="live-participants" class="live-participants"></div></section><section class="live-panel"><h3>Discussion en direct</h3><div id="live-chatlog" class="live-chatlog" aria-live="polite"></div><form id="live-chatform" class="live-chatform"><input name="message" maxlength="800" placeholder="Écrire un message…" required><button class="btn sm">Envoyer</button><button id="live-file-btn" type="button" class="btn sm alt">📎</button><input id="live-file-input" type="file" hidden></form></section></div><p class="live-note">La caméra et le microphone restent sous votre contrôle. L’organisateur peut démarrer un enregistrement local de la réunion. Utilisez un navigateur récent et autorisez les appareils.</p>';document.body.appendChild(el)}
  $('#live-room-title').textContent=title||'Salle LIVE EFX';el.classList.add('open');return el;
}
function liveState(t){const n=$('#live-room-state');if(n)n.textContent=t}
function liveAddTile(key,name,stream,local=false){const grid=$('#live-room-videos');if(!grid)return;let tile=document.getElementById('live-tile-'+key);if(!tile){tile=document.createElement('div');tile.className='live-tile';tile.id='live-tile-'+key;tile.innerHTML='<video autoplay playsinline '+(local?'muted':'')+'></video><span class="live-name"></span>';grid.appendChild(tile)}tile.querySelector('video').srcObject=stream;tile.querySelector('.live-name').textContent=name+(local?' (vous)':'');}
function liveSignal(to,kind,data){if(!efxLiveCall?.channel)return;return efxLiveCall.channel.send({type:'broadcast',event:'signal',payload:{from:efxLiveCall.session,to,kind,data,name:profile?.full_name||user.email||'Participant'}})}
function liveChatAdd(name,message,mine=false){const box=$('#live-chatlog');if(!box)return;const item=document.createElement('div');item.className='live-msg'+(mine?' mine':'');const who=document.createElement('b');who.textContent=name+' : ';const body=document.createElement('span');body.textContent=message;item.append(who,body);box.appendChild(item);while(box.children.length>100)box.firstChild.remove();box.scrollTop=box.scrollHeight}
function liveRenderPeople(){if(!efxLiveCall)return;const list=$('#live-participants');if(!list)return;const people=Object.values(efxLiveCall.channel.presenceState()).flat().filter(x=>x?.session);$('#live-count').textContent='('+people.length+')';list.innerHTML='';people.forEach(person=>{const row=document.createElement('div');row.className='live-person';const label=document.createElement('span');label.textContent=(person.name||'Participant')+(person.session===efxLiveCall.session?' (vous)':'')+(person.isHost?' · organisateur':person.role==='moderator'?' · modérateur':'');row.appendChild(label);if((efxLiveCall.isHost||efxLiveCall.role==='moderator')&&person.session!==efxLiveCall.session){const mute=document.createElement('button');mute.className='btn sm alt';mute.textContent='Demander coupure micro';mute.onclick=()=>efxLiveCall.channel.send({type:'broadcast',event:'moderation',payload:{action:'mute',to:person.session}});row.appendChild(mute);if(efxLiveCall.isHost){const kick=document.createElement('button');kick.className='btn sm alt';kick.textContent='Retirer';kick.onclick=()=>{if(confirm('Retirer '+(person.name||'ce participant')+' de la réunion ?'))efxLiveCall.channel.send({type:'broadcast',event:'moderation',payload:{action:'kick',to:person.session}})};row.appendChild(kick)}}list.appendChild(row)})}
async function liveRaiseHand(){if(!efxLiveCall)return;await efxLiveCall.channel.send({type:'broadcast',event:'hand',payload:{from:efxLiveCall.session,name:profile?.full_name||user.email||'Participant'}});toast('Votre demande de parole a été envoyée.')}
async function liveSendChat(message){if(!efxLiveCall||!message.trim())return;const body=message.trim().slice(0,800),name=profile?.full_name||user.email||'Participant';liveChatAdd(name,body,true);await efxLiveCall.channel.send({type:'broadcast',event:'chat',payload:{from:efxLiveCall.session,name,body}})}
function liveFileAdd(name,url,from='Participant',mine=false){const box=$('#live-chatlog');if(!box)return;const item=document.createElement('div');item.className='live-msg'+(mine?' mine':'');const label=document.createElement('b');label.textContent=from+' a partagé un fichier : ';const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=name;link.style.color='#f6d77b';item.append(label,link);box.appendChild(item);box.scrollTop=box.scrollHeight}
async function liveShareFile(file){if(!efxLiveCall||!file)return;if(file.size>20*1024*1024)return toast('Fichier trop volumineux (maximum 20 Mo).',1);const allowed=['application/pdf','image/jpeg','image/png','image/webp','text/plain','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'];if(!allowed.includes(file.type))return toast('Formats acceptés : PDF, images, TXT, Word, Excel et PowerPoint récents.',1);try{const path=user.id+'/'+efxLiveCall.id+'/'+Date.now()+'-'+file.name.replace(/[^a-zA-Z0-9._-]/g,'_');const up=await db.storage.from('live-files').upload(path,file,{contentType:file.type});if(up.error)throw up.error;const signed=await db.storage.from('live-files').createSignedUrl(path,604800);if(signed.error)throw signed.error;const url=signed.data.signedUrl,name=profile?.full_name||user.email||'Participant';liveFileAdd(file.name,url,name,true);await efxLiveCall.channel.send({type:'broadcast',event:'file',payload:{from:efxLiveCall.session,name,file:file.name,url}});toast('Fichier partagé avec les participants.')}catch(err){toast('Partage impossible : '+err.message,1)}}
function livePeer(pcSession,name){if(efxLiveCall.peers.has(pcSession))return efxLiveCall.peers.get(pcSession).pc;const pc=new RTCPeerConnection({iceServers:[{urls:'stun:stun.l.google.com:19302'},{urls:'stun:stun1.l.google.com:19302'}]});const entry={pc,name,stream:new MediaStream(),pending:[]};efxLiveCall.peers.set(pcSession,entry);efxLiveCall.local.getTracks().forEach(t=>pc.addTrack(t,efxLiveCall.local));pc.onicecandidate=e=>{if(e.candidate)liveSignal(pcSession,'candidate',e.candidate)};pc.ontrack=e=>{const tracks=e.streams?.[0]?.getTracks()||[e.track];tracks.forEach(t=>{if(!entry.stream.getTracks().some(x=>x.id===t.id))entry.stream.addTrack(t)});liveAddTile(pcSession,name,entry.stream,false)};pc.onconnectionstatechange=()=>{if(pc.connectionState==='failed')liveState('Connexion difficile avec '+name+' : réseau ou serveur TURN nécessaire.');};return pc}
async function liveMakeOffer(peer){const pc=livePeer(peer.session,peer.name);const offer=await pc.createOffer();await pc.setLocalDescription(offer);await liveSignal(peer.session,'offer',pc.localDescription)}
async function livePresenceSync(){if(!efxLiveCall)return;const states=efxLiveCall.channel.presenceState(),seen=new Set();Object.values(states).flat().forEach(x=>{if(!x?.session||x.session===efxLiveCall.session)return;seen.add(x.session);if(efxLiveCall.session.localeCompare(x.session)<0&&!efxLiveCall.peers.has(x.session))liveMakeOffer(x).catch(e=>console.warn('Offer LIVE',e));});for(const [sid,v] of efxLiveCall.peers){if(!seen.has(sid)){v.pc.close();efxLiveCall.peers.delete(sid);document.getElementById('live-tile-'+sid)?.remove()}}liveRenderPeople();const count=seen.size+1;liveState(count+' participant(s) connecté(s) · salle EFX');}
async function liveJoinNative(id,e){
  if(efxLiveCall)return toast('Vous êtes déjà dans une salle LIVE',1);
  if(!navigator.mediaDevices?.getUserMedia||!window.RTCPeerConnection)return toast('La visioconférence nécessite un navigateur récent et une connexion HTTPS.',1);
  liveRoomShell(e.title);liveState('Vérification de votre accès à la salle…');
  try{
    let access=await db.rpc('live_request_access',{p_event:id});if(access.error)throw access.error;access=access.data||{};
    if(access.status==='waiting'){liveState('Salle d’attente : votre demande a été envoyée à l’organisateur…');let granted=false;for(let i=0;i<60;i++){await new Promise(r=>setTimeout(r,3000));const check=await db.rpc('live_access_status',{p_event:id});if(check.error)throw check.error;const st=check.data?.status;if(st==='approved'){access=check.data;granted=true;break}if(st==='denied')throw new Error('Votre demande d’accès a été refusée par l’organisateur.');if(st==='banned')throw new Error('Vous ne pouvez plus accéder à cette salle LIVE.')}if(!granted)throw new Error('Votre demande est toujours en attente. Vous pourrez réessayer depuis la page LIVE.')}
    if(access.status==='denied')throw new Error('Votre demande d’accès a été refusée.');if(access.status==='banned')throw new Error('Vous ne pouvez plus accéder à cette salle LIVE.');
    liveState('Accès accepté · demande des autorisations caméra et microphone…');
    const local=await navigator.mediaDevices.getUserMedia({audio:true,video:{width:{ideal:1280},height:{ideal:720}}});
    const secret=(e.room_url||'').replace(/^native:\/\//,'');if(!secret)throw new Error('Identifiant de salle absent.');
    const session=crypto.randomUUID(),topic='efx-live-'+id+'-'+secret;
    const channel=db.channel(topic,{config:{broadcast:{ack:false,self:false},presence:{key:session}}});
    efxLiveCall={id,session,channel,local,peers:new Map(),screen:null,mic:true,cam:true,isHost:e.created_by===user.id,role:access.role||'participant',host:e.created_by===user.id?session:null,recorder:null,recordChunks:[]};
    liveAddTile('local',profile?.full_name||user.email||'Participant',local,true);
    const recBtn=$('#live-record');if(recBtn)recBtn.hidden=!efxLiveCall.isHost;
    $('#live-chatform').onsubmit=async ev=>{ev.preventDefault();const input=ev.currentTarget.elements.message;if(input.value.trim()){const value=input.value;input.value='';try{await liveSendChat(value)}catch(err){toast('Message non envoyé : '+err.message,1)}}};
    $('#live-file-btn').onclick=()=>$('#live-file-input').click();
    $('#live-file-input').onchange=async ev=>{const file=ev.target.files?.[0];ev.target.value='';if(file)await liveShareFile(file)};
    channel.on('broadcast',{event:'chat'},({payload})=>{if(payload?.from!==session&&payload?.body)liveChatAdd(payload.name||'Participant',String(payload.body).slice(0,800))})
    .on('broadcast',{event:'file'},({payload})=>{if(payload?.from!==session&&payload?.url&&payload?.file)liveFileAdd(String(payload.file).slice(0,180),payload.url,payload.name||'Participant')})
    .on('broadcast',{event:'moderation'},async({payload})=>{if(payload?.to!==session)return;if(payload.action==='kick'){toast('Vous avez été retiré de cette réunion par l’organisateur.',1);await liveLeaveRoom()}else if(payload.action==='mute'){efxLiveCall?.local.getAudioTracks().forEach(t=>t.enabled=false);if(efxLiveCall){efxLiveCall.mic=false;const b=$('#live-mic');if(b){b.textContent='🔇 Micro coupé par l’organisateur';b.classList.remove('active')}}toast('Votre microphone a été coupé par l’organisateur.',1)}})
    .on('broadcast',{event:'signal'},async({payload})=>{
      if(!efxLiveCall||!payload||payload.to!==session||payload.from===session)return;
      try{const entry=efxLiveCall.peers.get(payload.from),pc=entry?.pc||livePeer(payload.from,'Participant');
        if(payload.kind==='offer'){await pc.setRemoteDescription(new RTCSessionDescription(payload.data));const answer=await pc.createAnswer();await pc.setLocalDescription(answer);await liveSignal(payload.from,'answer',pc.localDescription)}
        else if(payload.kind==='answer'){if(pc.signalingState==='have-local-offer')await pc.setRemoteDescription(new RTCSessionDescription(payload.data))}
        else if(payload.kind==='candidate'){if(pc.remoteDescription)await pc.addIceCandidate(new RTCIceCandidate(payload.data));else efxLiveCall.peers.get(payload.from).pending.push(payload.data)}
      }catch(err){console.warn('Signal LIVE',err)}
    }).on('broadcast',{event:'hand'},({payload})=>{if((efxLiveCall?.isHost||efxLiveCall?.role==='moderator')&&payload?.from!==session)toast('✋ '+(payload?.name||'Un participant')+' demande la parole.')}).on('presence',{event:'sync'},livePresenceSync);
    const status=await new Promise(resolve=>channel.subscribe(s=>{if(s==='SUBSCRIBED')resolve(s);else if(s==='CHANNEL_ERROR'||s==='TIMED_OUT')resolve(s)}));
    if(status!=='SUBSCRIBED')throw new Error('Impossible de rejoindre la salle. Vérifiez que Supabase Realtime est activé.');
    await channel.track({session,uid:user.id,name:profile?.full_name||user.email||'Participant',isHost:efxLiveCall.isHost,role:efxLiveCall.role});await livePresenceSync();
    if(e.status==='scheduled'&&e.created_by===user.id)await db.from('live_events').update({status:'live'}).eq('id',id);
    liveState('Vous êtes dans la salle · caméra et microphone actifs');
  }catch(err){console.error(err);await liveLeaveRoom();toast(err.message||'Accès caméra/microphone refusé ou indisponible.',1,7000)}
}
async function liveToggleMic(){if(!efxLiveCall)return;efxLiveCall.mic=!efxLiveCall.mic;efxLiveCall.local.getAudioTracks().forEach(t=>t.enabled=efxLiveCall.mic);const b=$('#live-mic');b.textContent=efxLiveCall.mic?'🎙 Micro activé':'🔇 Micro coupé';b.classList.toggle('active',efxLiveCall.mic)}
async function liveToggleCam(){if(!efxLiveCall)return;efxLiveCall.cam=!efxLiveCall.cam;efxLiveCall.local.getVideoTracks().forEach(t=>t.enabled=efxLiveCall.cam);const b=$('#live-cam');b.textContent=efxLiveCall.cam?'📷 Caméra activée':'🚫 Caméra coupée';b.classList.toggle('active',efxLiveCall.cam)}
async function liveToggleShare(){if(!efxLiveCall)return;try{if(!efxLiveCall.screen){const stream=await navigator.mediaDevices.getDisplayMedia({video:true});const track=stream.getVideoTracks()[0];efxLiveCall.screen=track;for(const v of efxLiveCall.peers.values()){const sender=v.pc.getSenders().find(s=>s.track?.kind==='video');if(sender)await sender.replaceTrack(track)}track.onended=()=>liveStopShare();$('#live-share').textContent='Arrêter le partage';$('#live-share').classList.add('active')}else await liveStopShare()}catch(e){toast('Partage d’écran indisponible ou refusé.',1)}}
async function liveStopShare(){if(!efxLiveCall?.screen)return;const old=efxLiveCall.screen;efxLiveCall.screen=null;const cam=efxLiveCall.local.getVideoTracks()[0];for(const v of efxLiveCall.peers.values()){const sender=v.pc.getSenders().find(s=>s.track?.kind==='video');if(sender&&cam)await sender.replaceTrack(cam)}old.stop();$('#live-share').textContent='🖥 Partager l’écran';$('#live-share').classList.remove('active')}
async function liveToggleRecord(){const c=efxLiveCall;if(!c?.isHost)return toast('Seul l’organisateur peut enregistrer.',1);if(c.recorder&&c.recorder.state==='recording'){c.recorder.stop();$('#live-record').textContent='⏳ Finalisation…';$('#live-record').disabled=true;return}try{if(!window.MediaRecorder)throw new Error('Enregistrement non pris en charge par ce navigateur.');const videos=[...document.querySelectorAll('#live-room-videos video')],canvas=document.createElement('canvas');canvas.width=1280;canvas.height=720;const ctx=canvas.getContext('2d');let raf=0;const draw=()=>{ctx.fillStyle='#101318';ctx.fillRect(0,0,canvas.width,canvas.height);const count=Math.max(1,videos.length),cols=count===1?1:2,rows=Math.ceil(count/cols),w=canvas.width/cols,h=canvas.height/rows;videos.forEach((v,i)=>{if(!v.videoWidth)return;const x=(i%cols)*w,y=Math.floor(i/cols)*h,scale=Math.min(w/v.videoWidth,h/v.videoHeight),dw=v.videoWidth*scale,dh=v.videoHeight*scale;ctx.drawImage(v,x+(w-dw)/2,y+(h-dh)/2,dw,dh)});raf=requestAnimationFrame(draw)};draw();const videoStream=canvas.captureStream(20),audioCtx=new (window.AudioContext||window.webkitAudioContext)(),dest=audioCtx.createMediaStreamDestination();[c.local,...[...c.peers.values()].map(v=>v.stream)].forEach(stream=>{if(stream.getAudioTracks().length){const source=audioCtx.createMediaStreamSource(new MediaStream(stream.getAudioTracks()));source.connect(dest)}});const recordingStream=new MediaStream([...videoStream.getVideoTracks(),...dest.stream.getAudioTracks()]);const mime=['video/webm;codecs=vp9,opus','video/webm;codecs=vp8,opus','video/webm'].find(x=>MediaRecorder.isTypeSupported(x));if(!mime)throw new Error('Format vidéo WebM non pris en charge.');c.recordChunks=[];const recorder=new MediaRecorder(recordingStream,{mimeType:mime});c.recorder=recorder;c.recordingResources={raf,videoStream,audioCtx};recorder.ondataavailable=e=>{if(e.data?.size)c.recordChunks.push(e.data)};recorder.onerror=e=>toast('Erreur pendant l’enregistrement : '+(e.error?.message||'inconnue'),1);recorder.onstop=async()=>{try{const blob=new Blob(c.recordChunks,{type:'video/webm'});if(!blob.size)throw new Error('Aucune donnée vidéo enregistrée.');if(blob.size>500*1024*1024)throw new Error('Enregistrement supérieur à 500 Mo.');const path=user.id+'/'+c.id+'-'+Date.now()+'.webm';const up=await db.storage.from('live-recordings').upload(path,blob,{contentType:'video/webm'});if(up.error)throw up.error;const upd=await db.from('live_events').update({replay_path:path}).eq('id',c.id).eq('created_by',user.id);if(upd.error)throw upd.error;toast('Rediffusion enregistrée dans EFX STUDYPLACE.');}catch(err){console.error(err);toast('Enregistrement non sauvegardé : '+err.message,1)}finally{cancelAnimationFrame(c.recordingResources?.raf);c.recordingResources?.videoStream.getTracks().forEach(t=>t.stop());c.recordingResources?.audioCtx.close().catch(()=>{});c.recordingResources=null;c.recorder=null;c.recordChunks=[];const b=$('#live-record');if(b){b.disabled=false;b.textContent='⏺ Enregistrer';b.classList.remove('active')}}};recorder.start(1000);$('#live-record').textContent='⏹ Arrêter l’enregistrement';$('#live-record').classList.add('active');toast('Enregistrement démarré sur cet appareil.')}catch(err){toast(err.message||'Impossible de démarrer l’enregistrement.',1)}}
async function liveLeaveRoom(){const c=efxLiveCall;if(c){if(c.recorder?.state==='recording'){if(!confirm('Un enregistrement est en cours. Quitter arrêtera et sauvegardera l’enregistrement. Continuer ?'))return;c.recorder.stop();await new Promise(resolve=>{const r=c.recorder;if(!r){resolve();return}const done=()=>resolve();r.addEventListener('stop',done,{once:true});setTimeout(done,12000)})}efxLiveCall=null;try{if(c.screen)c.screen.stop();c.local.getTracks().forEach(t=>t.stop());c.peers.forEach(v=>v.pc.close());await c.channel.untrack();await db.removeChannel(c.channel)}catch(e){console.warn(e)}}const el=$('#efx-live-room');if(el)el.classList.remove('open')}
async function liveOpenRoom(id){const e=(await q(db.from('live_events').select('*').eq('id',id).limit(1)))[0];if(!e)return toast('Événement introuvable',1);if(e.visibility!=='all_members'&&e.created_by!==user.id){const m=(await q(db.from('live_event_members').select('response').eq('event_id',id).eq('user_id',user.id).limit(1)))[0];if(m?.response!=='accepted')return toast('Acceptez l’invitation pour rejoindre ce LIVE',1)}
  if((e.room_url||'').startsWith('native://'))return liveJoinNative(id,e);
  window.open(e.room_url,'_blank','noopener,noreferrer');if(e.status==='scheduled'&&e.created_by===user.id)await db.from('live_events').update({status:'live'}).eq('id',id);
}
async function liveDecideAccess(eventId,userId,decision){const r=await db.rpc('live_decide_access',{p_event:eventId,p_user:userId,p_decision:decision});if(r.error)return toast(r.error.message,1);toast(decision==='approved'?'Participant admis.':decision==='banned'?'Participant bloqué.':'Demande refusée.');route()}
async function liveSetRole(eventId,userId,role){const r=await db.rpc('live_set_role',{p_event:eventId,p_user:userId,p_role:role});if(r.error)return toast(r.error.message,1);toast(role==='moderator'?'Rôle modérateur attribué.':'Rôle participant rétabli.');route()}
async function liveRespond(id,response){const{error}=await db.rpc('live_respond',{p_event:id,p_response:response});error?toast(error.message,1):(toast(response==='accepted'?'Invitation acceptée':'Invitation refusée'),route())}
async function liveReplay(id){const e=(await q(db.from('live_events').select('*').eq('id',id).limit(1)))[0];if(!e)return;if(e.replay_url)return window.open(e.replay_url,'_blank','noopener');if(e.replay_path){const r=await db.storage.from('live-recordings').createSignedUrl(e.replay_path,3600);if(r.error)return toast(r.error.message,1);window.open(r.data.signedUrl,'_blank','noopener')}}
async function liveDeleteReplay(id){if(!user||!confirm('Supprimer définitivement la rediffusion de cet événement ? L’événement LIVE sera conservé.'))return;try{const e=(await q(db.from('live_events').select('id,created_by,replay_path,replay_url').eq('id',id).limit(1)))[0];if(!e)throw new Error('Événement introuvable.');if(!admin&&e.created_by!==user.id)throw new Error('Seul l’organisateur ou l’administrateur peut supprimer cette rediffusion.');const upd=await db.from('live_events').update({replay_path:null,replay_url:null}).eq('id',id);if(upd.error)throw upd.error;if(e.replay_path){const rm=await db.storage.from('live-recordings').remove([e.replay_path]);if(rm.error){console.warn('Fichier de rediffusion non supprimé du stockage',rm.error);toast('Rediffusion retirée de l’événement, mais le fichier de stockage n’a pas pu être effacé : '+rm.error.message,1);route();return}}toast('Rediffusion supprimée. L’événement est conservé.');route()}catch(err){toast('Suppression impossible : '+(err.message||err),1)}}

async function liveDeleteEvent(id){if(!user||!confirm('Supprimer définitivement cet ancien événement LIVE, ses invitations, ses accès et sa rediffusion éventuelle ? Cette action est irréversible.'))return;try{const e=(await q(db.from('live_events').select('id,created_by,status,replay_path').eq('id',id).limit(1)))[0];if(!e)throw new Error('Événement introuvable.');if(!admin&&e.created_by!==user.id)throw new Error('Seul l’organisateur ou l’administrateur peut supprimer cet événement.');if(!admin&&!['past','cancelled'].includes(e.status))throw new Error('Un LIVE en cours ou programmé ne peut pas être supprimé ici.');if(e.replay_path){const rm=await db.storage.from('live-recordings').remove([e.replay_path]);if(rm.error)throw new Error('Impossible de supprimer la rediffusion : '+rm.error.message)}const del=await db.from('live_events').delete().eq('id',id);if(del.error)throw del.error;toast('Événement LIVE supprimé.');route()}catch(err){toast('Suppression impossible : '+(err.message||err),1)}}
async function liveUploadReplay(id,file){if(!file||!['video/mp4','video/webm'].includes(file.type))return toast('Choisissez une vidéo MP4 ou WebM',1);if(file.size>500*1024*1024)return toast('La vidéo dépasse 500 Mo',1);const path=user.id+'/'+id+'-'+Date.now()+'.'+(file.type==='video/webm'?'webm':'mp4');const u=await db.storage.from('live-recordings').upload(path,file);if(u.error)return toast(u.error.message,1);const r=await db.from('live_events').update({replay_path:path,status:'past'}).eq('id',id).eq('created_by',user.id);if(r.error)toast(r.error.message,1);else toast('Rediffusion enregistrée')}
R.live=async()=>{
  if(need())return;if(!user)return loginCard('Live');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
  const isLiveTeacher=profile?.statut==='enseignant';
  const [teacherForms,teacherFormAssignments,teacherRep]=isLiveTeacher?await Promise.all([q(db.from('teacher_formations').select('form_id').eq('user_id',user.id)),q(db.from('teacher_assignments').select('form_id').eq('teacher_id',user.id).eq('assignment_type','formation').eq('status','accepted')),q(db.from('teacher_assignments').select('id,level_key,class_key').eq('teacher_id',user.id).eq('assignment_type','repetition').eq('status','accepted'))]):[[],[],[]];
  const formIds=[...new Set([...teacherForms.map(x=>x.form_id),...teacherFormAssignments.map(x=>x.form_id)].filter(Boolean))];
  const formChoices=formIds.length?await q(db.from('forms').select('id,title').in('id',formIds).order('title')):[];
  const repChoices=admin?[]:teacherRep;
  const[events,members,accessRows,peers]=await Promise.all([
    q(db.from('live_events').select('*').order('starts_at',{ascending:false}).limit(100)),
    q(db.from('live_event_members').select('*').eq('user_id',user.id)),
    q(db.from('live_event_access').select('*')),
    db.rpc('list_peers').then(r=>(r.data||[]).filter(x=>x.assoc==='accepted')).catch(()=>[])
  ]);
  const etabs=admin?await q(db.from('establishments').select('id,name').eq('is_active',true).order('name')):(profile?.statut==='etablissement'||profile?.is_establishment_manager)?await q(db.from('establishments').select('id,name').eq('manager_id',user.id).eq('is_active',true)):[];
  const ownedIds=new Set(events.filter(e=>e.created_by===user.id).map(e=>e.id));const accessUids=[...new Set(accessRows.filter(a=>ownedIds.has(a.event_id)).map(a=>a.user_id))];const accessProfiles=accessUids.length?await q(db.from('profiles').select('id,full_name').in('id',accessUids)):[];const accessNames=new Map(accessProfiles.map(p=>[p.id,p.full_name]));
  const mem=new Map(members.map(x=>[x.event_id,x])),ids=new Set(peers.map(x=>x.id));
  const visible=events.filter(e=>admin||e.created_by===user.id||e.visibility==='all_members'||mem.has(e.id));
  const ownedEvents=events.filter(e=>e.created_by===user.id),liveOwned=ownedEvents.filter(e=>e.status==='live'&&!livePast(e)).length,scheduledOwned=ownedEvents.filter(e=>e.status==='scheduled'&&!livePast(e)).length;
  let userOpts=peers.map(p=>'<option value="'+p.id+'">'+esc(p.full_name)+'</option>').join('');
  if(admin){const us=await db.rpc('list_users');userOpts+=(us.data||[]).filter(x=>!x.is_adm&& !ids.has(x.id)).map(p=>'<option value="'+p.id+'">'+esc(p.full_name||p.email)+'</option>').join('')}
  set('<h2>🔴 Live</h2><p>Programmez une séance, invitez des membres et rejoignez une salle vidéo intégrée à EFX STUDYPLACE. Caméra, microphone et partage d’écran sont disponibles dans le navigateur. Les événements terminés peuvent recevoir une rediffusion MP4/WebM déposée par leur organisateur.</p>'+
  '<h3>Tableau de bord de l’organisateur</h3><div class="grid"><div class="card"><span class="small">Mes événements</span><h2>'+ownedEvents.length+'</h2></div><div class="card"><span class="small">En direct</span><h2>'+liveOwned+'</h2></div><div class="card"><span class="small">Programmés</span><h2>'+scheduledOwned+'</h2></div></div>'+(()=>{const mine=new Set(ownedEvents.map(e=>e.id));const pending=accessRows.filter(a=>mine.has(a.event_id)&&a.status==='waiting');const approved=accessRows.filter(a=>mine.has(a.event_id)&&a.status==='approved');return '<section class="card"><h3>🚪 Salle d’attente · demandes en attente ('+pending.length+')</h3><button class="btn sm alt" type="button" onclick="route()">Actualiser les demandes</button>'+(pending.map(a=>{const ev=ownedEvents.find(e=>e.id===a.event_id);return '<div class="live-person"><span>'+esc(ev?.title||'LIVE')+' · '+esc(accessNames.get(a.user_id)||a.user_id.slice(0,8))+'</span><button class="btn sm" onclick="liveDecideAccess('+a.event_id+',\''+a.user_id+'\',\'approved\')">Admettre</button><button class="btn sm alt" onclick="liveDecideAccess('+a.event_id+',\''+a.user_id+'\',\'denied\')">Refuser</button><button class="btn sm alt" onclick="liveDecideAccess('+a.event_id+',\''+a.user_id+'\',\'banned\')">Bloquer</button></div>'}).join('')||'<p class="small">Aucune demande en attente.</p>')+'<h3>Rôles des participants</h3>'+(approved.map(a=>'<div class="live-person"><span>'+esc(ownedEvents.find(e=>e.id===a.event_id)?.title||'LIVE')+' · '+esc(accessNames.get(a.user_id)||a.user_id.slice(0,8))+'</span><button class="btn sm alt" onclick="liveSetRole('+a.event_id+',\''+a.user_id+'\',\'moderator\')">Nommer modérateur</button><button class="btn sm alt" onclick="liveSetRole('+a.event_id+',\''+a.user_id+'\',\'participant\')">Rétablir participant</button></div>').join('')||'<p class="small">Aucun participant à gérer pour le moment.</p>')+'</section>'})()+(isLiveTeacher?'<form id="live-create" class="card"><h3>Programmer un événement LIVE</h3><p class="small">Une affectation est une formation ou un cours de répétition qui vous a été attribué et accepté. Sélectionnez-la pour rattacher le LIVE au bon groupe pédagogique.</p><div class="fields"><label>Titre<input name="title" required maxlength="180"></label><label>Type<select name="event_type"><option value="formation">Formation</option><option value="repetition">Cours de répétition</option>'+'</select></label><label>Affectation pédagogique (formation ou répétition)<select name="context_id" required><option value="">Choisir une affectation acceptée</option>'+formChoices.map(x=>'<option value="'+x.id+'" data-context-type="formation">Formation · '+esc(x.title)+'</option>').join('')+repChoices.map(x=>'<option value="'+x.id+'" data-context-type="repetition">Répétition · '+esc(x.class_key||('Niveau '+(x.level_key||'')))+'</option>').join('')+(formChoices.length+repChoices.length?'':'<option value="" disabled>Aucune affectation acceptée disponible</option>')+'</select></label>'+'<label>Date et heure<input type="datetime-local" name="starts_at"></label><label>Durée (minutes)<input type="number" name="duration" min="15" max="600" value="60"></label></div><label>Description<textarea name="description" rows="2"></textarea></label><label>Inviter les membres (Ctrl/Cmd pour plusieurs)<select name="invites" multiple size="5">'+userOpts+'</select></label><div class="row"><button class="btn" type="submit" data-live-mode="scheduled">Programmer le LIVE</button><button class="btn alt" type="button" id="live-start-now">🔴 Démarrer un LIVE maintenant</button></div></form>':'<div class="card"><h3>LIVE pédagogique</h3><p>Seuls les enseignants affectés peuvent programmer ou lancer un LIVE de formation ou de répétition. Pour un LIVE collectif, ouvrez un groupe et utilisez le bouton de lancement du groupe.</p></div>')+
  '<h3>Événements</h3><div class="grid">'+visible.map(e=>{const m=mem.get(e.id),owner=e.created_by===user.id||admin,past=livePast(e),response=m?.response;return '<div class="card"><span class="tag">'+(past?'Passé de '+liveAgo(e):e.status==='live'?'En direct':'Programmé')+'</span><h3>'+esc(e.title)+'</h3><p class="small">'+esc(e.event_type)+' · '+new Date(e.starts_at).toLocaleString(LOC)+'</p><p>'+esc(e.description||'')+'</p>'+
    (response==='invited'?'<button class="btn sm" onclick="liveRespond('+e.id+',\'accepted\')">Rejoindre</button> <button class="btn sm alt" onclick="liveRespond('+e.id+',\'declined\')">Refuser</button>':
    (!past&&e.status!=='cancelled'&&(owner||e.visibility==='all_members'||response==='accepted')?'<button class="btn sm" onclick="liveOpenRoom('+e.id+')">Rejoindre le LIVE</button>':''))+
    (past&& (e.replay_path||e.replay_url)?'<button class="btn sm alt" onclick="liveReplay('+e.id+')">▶ Revivre</button>':'')+(owner&&(e.replay_path||e.replay_url)?'<button class="btn sm danger" onclick="liveDeleteReplay('+e.id+')">🗑 Supprimer la rediffusion</button>':'')+
    (owner&&past?'<button class="btn sm danger" onclick="liveDeleteEvent('+e.id+')">🗑 Supprimer le LIVE</button>':'')+(owner&&past&&!e.replay_path&&!e.replay_url?'<label class="small">Ajouter l’enregistrement<input type="file" accept="video/mp4,video/webm" onchange="liveUploadReplay('+e.id+',this.files[0])"></label>':'')+
    (owner?'<p class="small">Salle vidéo : '+((e.room_url||'').startsWith('native://')?'Salle native EFX':'Ancienne salle externe')+'</p>':'')+'</div>'}).join('')||'<p>Aucun événement LIVE pour le moment.</p>'+'</div>');
  if($('#live-create')){
    const hasLiveAssignments=formChoices.length+repChoices.length>0;
    if(!hasLiveAssignments){$('#live-create').querySelectorAll('button[type=submit],#live-start-now').forEach(b=>b.disabled=true);$('#live-create').insertAdjacentHTML('beforeend','<p class="small" role="status">Vous ne pouvez pas lancer de LIVE tant qu’aucune affectation de formation ou de répétition n’a été acceptée sur votre compte.</p>')}
    $('#live-create').onsubmit=async ev=>{ev.preventDefault();await createLiveEvent('scheduled')};
    $('#live-start-now').onclick=()=>createLiveEvent('now');
  }
  async function createLiveEvent(mode){const f=$('#live-create');if(!f||!isLiveTeacher)return toast('Seuls les enseignants affectés peuvent lancer un LIVE pédagogique.',1);const v=Object.fromEntries(new FormData(f)),ids=[...f.elements.invites.selectedOptions].map(o=>o.value),start=mode==='now'?new Date():new Date(v.starts_at);if(mode==='scheduled'&&(!v.starts_at||!Number.isFinite(start.getTime())||start<new Date(Date.now()-60000)))return toast('Choisissez une date future',1);
    const type=v.event_type,contextOption=f.elements.context_id.selectedOptions[0];if(!['formation','repetition'].includes(type)||!v.context_id||contextOption?.dataset.contextType!==type)return toast('Aucune affectation valide : choisissez une formation ou une répétition qui vous a été attribuée et acceptée.',1);
    const room='native://'+crypto.randomUUID();
    const row={title:(v.title||'').trim(),description:v.description||null,event_type:type,context_id:+v.context_id,visibility:ids.length?'invited':'all_members',room_url:room,starts_at:start.toISOString(),ends_at:new Date(start.getTime()+(+v.duration||60)*60000).toISOString(),created_by:user.id,status:mode==='now'?'live':'scheduled'};if(!row.title)return toast('Saisissez le titre du LIVE.',1);
    const r=await db.from('live_events').insert(row).select('id').single();if(r.error)return toast(r.error.message,1);
    if(ids.length){const ir=await db.from('live_event_members').insert([...new Set(ids)].map(uid=>({event_id:r.data.id,user_id:uid})));if(ir.error)return toast(ir.error.message,1)}
    toast(mode==='now'?'LIVE créé : ouverture de la salle…':'Événement LIVE programmé');if(mode==='now'){await liveOpenRoom(r.data.id)}else route();
  }
};


// ---------- Gestionnaire d'établissement : inscription, activités et recrutements ----------
R['creer-etablissement']=async()=>{
 if(!user)return loginCard('Créer un établissement');if(!sub&&!admin)return set('<div class="card narrow"><h2>Abonnement requis</h2><p>Le gestionnaire doit disposer d’un abonnement actif pour enregistrer un établissement.</p><a class="btn" href="#/abonnement">S’abonner</a></div>');
 const own=await q(db.from('establishments').select('*').eq('manager_id',user.id).limit(1));if(own[0]){location.hash='#/gestion-etablissement/'+own[0].id;return}
 set(`<h2>Enregistrer mon établissement</h2><p>Les coordonnées du gestionnaire sont récupérées depuis votre compte EFX STUDYPLACE.</p><div class="card"><b>${esc(profile?.full_name||'')}</b><p>${esc(profile?.phone||'')} · ${esc(user.email||'')}</p></div><form id="est-create" class="card"><div class="fields"><label>Nom de l’établissement<input name="name" required maxlength="180"></label><label>Type<select name="kind" required>${ETAB_KINDS.map(x=>`<option>${esc(x)}</option>`).join('')}</select></label><label>Adresse<input name="address"></label><label>Téléphone public<input name="phone"></label><label>E-mail public<input name="email" type="email"></label><label>Site web<input name="website" type="url"></label><label>Vidéo de présentation<input name="video_url" type="url"></label></div><label>Description<textarea name="description" rows="4"></textarea></label><div class="fields"><label>Logo<input name="logo" type="file" accept="image/*"></label><label>Image de couverture<input name="cover" type="file" accept="image/*"></label></div><button class="btn">Enregistrer l’établissement</button></form>`);
 $('#est-create').onsubmit=async ev=>{ev.preventDefault();const f=ev.target,v=Object.fromEntries(new FormData(f));if(!sub&&!admin)return toast('Abonnement actif requis',1);try{const logo=v.logo?.size?await upImg(v.logo,'etab'):null,cover=v.cover?.size?await upImg(v.cover,'etab'):null;const r=await db.rpc('register_establishment',{p_name:v.name.trim(),p_kind:v.kind,p_description:v.description||null,p_address:v.address||null,p_phone:v.phone||profile?.phone||null,p_email:v.email||user.email,p_website:safeL(v.website)||null,p_video_url:safeL(v.video_url)||null,p_logo_path:logo,p_cover_path:cover});if(r.error)throw r.error;await loadProfile();toast('Établissement enregistré');try{localStorage.removeItem('efx_preferred_profile')}catch(e){}location.hash='#/gestion-etablissement/'+r.data}catch(x){toast(x.message||'Enregistrement impossible',1)}};
};
R['gestion-etablissement']=async id=>{
 if(!user)return loginCard('Gestion de mon établissement');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');
 const e=id?(await q(db.from('establishments').select('*').eq('id',+id)))[0]:(await q(db.from('establishments').select('*').eq('manager_id',user.id).limit(1)))[0];if(!e&&!admin||(e&&!admin&&e.manager_id!==user.id))return set('<div class="card">Vous n’êtes pas gestionnaire de cet établissement.</div>');
 const est=e||(id?(await q(db.from('establishments').select('*').eq('id',+id)))[0]:null);if(!est)return set('<div class="card">Établissement introuvable.</div>');
 const[acts,recruits,apps,participants]=await Promise.all([q(db.from('establishment_activities').select('*').eq('est_id',est.id).order('id',{ascending:false})),q(db.from('establishment_recruitments').select('*').eq('est_id',est.id).order('id',{ascending:false})),q(db.from('establishment_recruitment_applications').select('*').order('id',{ascending:false})),q(db.from('establishment_activity_participants').select('*').order('created_at',{ascending:false}))]);
 set(`<h2>Gestionnaire · ${esc(est.name)}</h2><p>Les coordonnées du gestionnaire sont liées à votre compte : ${esc(profile?.full_name||'')} · ${esc(profile?.phone||'')} · ${esc(user.email||'')}</p><form id="manager-activity" class="card"><h3>Ajouter une activité</h3><label>Intitulé<input name="title" required></label><label>Description<textarea name="description"></textarea></label><div class="fields"><label>Date de début<input name="starts_on" type="date"></label><label>Date de fin<input name="ends_on" type="date"></label><label>Image<input name="image" type="file" accept="image/*"></label><label>Vidéo<input name="video" type="file" accept="video/mp4,video/webm"></label><label>Lien complémentaire<input name="link" type="url" placeholder="https://…"></label></div><button class="btn">Ajouter l’activité</button></form><h3>Activités de l’établissement</h3>${acts.map(a=>`<div class="card"><b>${esc(a.title)}</b><p>${esc(a.description||'')}</p><button class="btn sm danger" data-del-activity="${a.id}">Supprimer</button></div>`).join('')||'<p>Aucune activité enregistrée.</p>'}<form id="manager-recruit" class="card"><h3>Lancer un recrutement</h3><label>Poste / activité recherchée<input name="title" required></label><label>Description<textarea name="description"></textarea></label><div class="fields"><label>Début<input name="starts_at" type="datetime-local"></label><label>Fin<input name="ends_at" type="datetime-local"></label></div><button class="btn">Publier le recrutement</button></form><h3>Recrutements publiés</h3>${recruits.map(r=>`<div class="card"><b>${esc(r.title)}</b><span class="tag">${esc(r.status)}</span><p>${esc(r.description||'')}</p><p class="small">Candidatures : ${apps.filter(a=>a.recruitment_id===r.id).length}</p>${apps.filter(a=>a.recruitment_id===r.id).map(a=>`<div class="live-person"><span>${esc(a.applicant_name||a.user_id)} · ${esc(a.applicant_phone||'')} · ${esc(a.status)}</span>${a.status==='pending'?`<button class="btn sm" data-recruit-decision="${a.id}" data-status="accepted">Accepter</button><button class="btn sm alt" data-recruit-decision="${a.id}" data-status="rejected">Refuser</button>`:''}</div>`).join('')}</div>`).join('')||'<p>Aucun recrutement.</p>'}<h3>Participants aux activités</h3>${acts.map(a=>`<div class="card"><b>${esc(a.title)}</b><p class="small">${participants.filter(p=>p.activity_id===a.id&&p.status==='registered').length} participant(s)</p>${participants.filter(p=>p.activity_id===a.id&&p.status==='registered').map(p=>`<p>${esc(p.full_name||p.user_id)} · ${esc(p.phone||'')}</p>`).join('')}</div>`).join('')}`);
 $('#manager-activity').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));try{const image=v.image?.size?await upImg(v.image,'etab'):null,video=v.video?.size?await upVideo(v.video):null;const r=await db.from('establishment_activities').insert({est_id:est.id,title:v.title.trim(),description:v.description||null,starts_on:v.starts_on||null,ends_on:v.ends_on||null,image_path:image,video_path:video,link:safeL(v.link)||null});if(r.error)throw r.error;toast('Activité ajoutée');route()}catch(x){toast(x.message,1)}};
 $('#app').querySelectorAll('[data-del-activity]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer définitivement cette activité ?'))return;const r=await db.from('establishment_activities').delete().eq('id',+b.dataset.delActivity).eq('est_id',est.id);r.error?toast(r.error.message,1):(toast('Activité supprimée'),route())});
 $('#manager-recruit').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));const r=await db.from('establishment_recruitments').insert({est_id:est.id,title:v.title.trim(),description:v.description||null,starts_at:v.starts_at?new Date(v.starts_at).toISOString():null,ends_at:v.ends_at?new Date(v.ends_at).toISOString():null,created_by:user.id});r.error?toast(r.error.message,1):(toast('Recrutement publié'),route())};
 $('#app').querySelectorAll('[data-recruit-decision]').forEach(b=>b.onclick=async()=>{const r=await db.from('establishment_recruitment_applications').update({status:b.dataset.status}).eq('id',+b.dataset.recruitDecision);r.error?toast(r.error.message,1):(toast('Candidature mise à jour'),route())});
};

// ---------- Groupes de discussion par formation, répétition et profil ----------
R.groupes=async(routeArg)=>{
 if(!user)return loginCard('Groupes de discussion');
 if(!sub&&!admin&&!profile?.is_establishment_manager)return set('<div class="card narrow"><h2>Abonnement requis</h2><p>Les groupes de discussion et les LIVE de groupe sont réservés aux membres abonnés.</p><a class="btn" href="#/abonnement">S’abonner</a></div>');
 const routeBits=(location.hash.slice(2)||'groupes').split('/'),groupId=routeBits[1]?Number(routeBits[1]):null;
 const groups=await q(db.from('discussion_groups').select('*').order('group_type').order('title'));
 const memberships=await q(db.from('discussion_group_members').select('group_id,member_role').eq('user_id',user.id));
 const joined=new Map(memberships.map(x=>[Number(x.group_id),x.member_role]));
 const myEsts=profile?.is_establishment_manager?await q(db.from('establishments').select('id,name').eq('manager_id',user.id)):[];
 const canManageEst=admin||myEsts.length>0;
 const group=groupId?groups.find(g=>Number(g.id)===groupId):null;
 if(groupId&&!group)return set('<div class="card"><h2>Groupe introuvable</h2><a class="btn" href="#/groupes">Retour aux groupes</a></div>');
 if(!groupId){
  set(`<h2>Groupes et communautés</h2><p>Ouvrez un groupe pour accéder à ses discussions, médias, LIVE et paramètres de membres.</p>${admin?'<div class="card"><b>Administration des groupes</b><p class="small">Actualiser les groupes pédagogiques existants.</p><button class="btn" id="groups-sync">⚙️ Créer / actualiser les groupes</button></div>':''}${canManageEst?`<div class="card"><h3>Communautés des établissements</h3><form id="est-group-create"><label>Établissement<select name="establishment" required>${(admin?await q(db.from('establishments').select('id,name').order('id')):myEsts).map(e=>`<option value="${e.id}">${esc(e.name||e.title||('Établissement '+e.id))}</option>`).join('')}</select></label><label>Nom du nouveau groupe<input name="title" minlength="3" maxlength="100" required placeholder="Ex. Terminale C – entraide"></label><button class="btn">Créer le groupe</button></form></div>`:''}<div class="grid">${groups.map(g=>`<article class="card"><h3>${esc(g.title)}</h3><span class="tag">${esc(g.group_type.replaceAll('_',' '))}</span><p>${joined.has(Number(g.id))?'<span class="ok">Membre du groupe</span>':'Accès selon votre profil et vos affectations'}</p><a class="btn sm" href="#/groupes/${g.id}">Ouvrir le groupe</a>${(admin||myEsts.some(e=>Number(e.id)===Number(g.establishment_id)))&&['establishment','establishment_custom'].includes(g.group_type)?` <button class="btn sm danger" data-group-delete="${g.id}">Supprimer</button>`:''}</article>`).join('')||'<div class="card">Aucun groupe disponible pour ce compte.</div>'}</div>`);
  if(admin&&$('#groups-sync'))$('#groups-sync').onclick=async()=>{const r=await db.rpc('sync_efx_discussion_groups');if(r.error)return toast(r.error.message,1);toast('Groupes créés / actualisés.');route()};
  $('#est-group-create')?.addEventListener('submit',async ev=>{ev.preventDefault();const f=ev.currentTarget,r=await db.rpc('create_efx_establishment_group',{p_establishment:Number(f.establishment.value),p_title:f.title.value.trim()});if(r.error)return toast(r.error.message,1);toast('Groupe créé');location.hash='#/groupes/'+r.data});
  $('#app').querySelectorAll('[data-group-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer définitivement ce groupe et son contenu ?'))return;const r=await db.rpc('delete_efx_establishment_group',{p_group:Number(b.dataset.groupDelete)});r.error?toast(r.error.message,1):(toast('Groupe supprimé'),route())});
  return;
 }
 try{
  if(!joined.has(groupId)){const j=await db.rpc('join_efx_group',{p_group:groupId});if(j.error)throw j.error;joined.set(groupId,'member')}
  const role=joined.get(groupId)||'member',isEstManager=admin||myEsts.some(e=>Number(e.id)===Number(group.establishment_id)),canModerate=isEstManager||role==='owner'||role==='moderator';
  const [msgs,media,memberRows]=await Promise.all([
   q(db.from('discussion_group_messages').select('id,sender,body,created_at,message_type,media_path,mime_type').eq('group_id',groupId).order('id',{ascending:true}).limit(150)),
   q(db.from('discussion_group_media').select('*').eq('group_id',groupId).order('id',{ascending:false}).limit(80)),
   db.rpc('list_efx_group_members',{p_group:groupId})
  ]);
  if(memberRows.error)throw memberRows.error;
  const memberIds=[...new Set([...msgs.map(m=>m.sender),...memberRows.data.map(m=>m.id)])];
  const profiles=memberIds.length?await q(db.from('profiles').select('id,full_name,avatar_path').in('id',memberIds)):[];
  const pmap=new Map(profiles.map(x=>[x.id,x]));
  const avatar=(uid)=>{const p=pmap.get(uid),url=avUrl(p?.avatar_path);return `<span class="efx-group-avatar">${url?`<img src="${esc(url)}" alt="Photo de ${esc(p?.full_name||'membre')}">`:'👤'}</span>`};
  const messageHtml=await Promise.all(msgs.map(async m=>{const who=pmap.get(m.sender)?.full_name||'Membre';let body=m.message_type==='voice'?'<em>Message vocal</em>':'';if(m.message_type==='voice'&&m.media_path){const u=await db.storage.from('group-media').createSignedUrl(m.media_path,3600);body=u.data?.signedUrl?`<audio controls preload="none" src="${esc(u.data.signedUrl)}"></audio>`:'<em>Message vocal indisponible</em>'}return `<div class="efx-group-message ${m.sender===user.id?'mine':''}">${avatar(m.sender)}<div class="efx-group-bubble"><b>${esc(who)}</b>${body||`<p>${esc(m.body||'')}</p>`}<small>${dt(m.created_at)}</small></div></div>`}));
  const mediaHtml=await Promise.all(media.map(async m=>{const u=await db.storage.from('group-media').createSignedUrl(m.file_path,3600);if(!u.data?.signedUrl)return '';const url=esc(u.data.signedUrl),type=m.mime_type||'';return `<article class="card efx-group-media"><b>${esc(m.file_name)}</b>${type.startsWith('image/')?`<img src="${url}" alt="${esc(m.file_name)}">`:type.startsWith('video/')?`<video controls preload="metadata" src="${url}"></video>`:type.startsWith('audio/')?`<audio controls src="${url}"></audio>`:''}<a class="btn sm alt" href="${url}" target="_blank" rel="noopener" download>Télécharger</a></article>`}));
  set(`<div class="row"><a class="btn alt" href="#/groupes">← Tous les groupes</a><span class="tag">${esc(group.group_type.replaceAll('_',' '))}</span></div><section class="card"><h2>${esc(group.title)}</h2><p class="small">Espace privé du groupe · seuls les membres autorisés peuvent consulter son contenu.</p><div class="tabs"><button class="btn sm" data-group-tab="discussion">Discussion</button><button class="btn sm alt" data-group-tab="medias">Médias</button><button class="btn sm alt" data-group-tab="membres">Membres (${memberRows.data.length})</button><button class="btn sm alt" data-group-tab="live">LIVE</button></div><section id="g-tab-discussion"><div class="efx-group-chat" id="group-log">${messageHtml.join('')||'<p class="small">Aucun message. Lancez la discussion !</p>'}</div><form id="group-send" class="efx-group-composer"><input name="body" maxlength="2000" placeholder="Écrire un message…" required><button class="btn">Envoyer</button><button type="button" class="btn alt" id="group-record">🎙️ Vocal</button></form><p id="group-record-state" class="small" aria-live="polite"></p><form id="group-upload" class="row"><label class="small">Partager une photo, vidéo ou un document<input type="file" name="file" accept="image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx" required></label><button class="btn alt">Joindre</button></form></section><section id="g-tab-medias" hidden><h3>Médias partagés</h3><div class="grid">${mediaHtml.join('')||'<p class="small">Aucun média partagé pour le moment.</p>'}</div></section><section id="g-tab-membres" hidden><h3>Membres du groupe</h3><p class="small">La liste des membres est volontairement cachée dans cet onglet.</p>${canModerate?'<button class="btn sm" id="group-add-member">＋ Ajouter un membre compatible</button>':''}<div class="efx-group-member-list">${memberRows.data.map(m=>`<article class="efx-group-member">${avatar(m.id)}<div class="efx-group-member-name"><b>${esc(m.full_name||'Membre')}</b><small>${esc(m.statut||'')} · ${esc(m.member_role==='owner'?'Responsable':m.member_role==='moderator'?'Modérateur':'Membre')}</small></div>${canModerate&&m.id!==user.id&&m.member_role!=='owner'?`<div class="row efx-group-actions">${(isEstManager||role==='owner')&&m.member_role!=='moderator'?`<button class="btn sm alt" data-member-action="moderate" data-member-id="${m.id}">Nommer modérateur</button>`:''}${(isEstManager||role==='owner')&&m.member_role==='moderator'?`<button class="btn sm alt" data-member-action="unmoderate" data-member-id="${m.id}">Retirer modération</button>`:''}<button class="btn sm danger" data-member-action="remove" data-member-id="${m.id}">Retirer</button></div>`:''}</article>`).join('')}</div></section><section id="g-tab-live" hidden><h3>Discussions en direct</h3><p>Organisez un direct réservé aux membres de ce groupe.</p><button class="btn" id="group-live">🔴 Lancer un LIVE de groupe</button></section></section>`);
  const switchTab=(name)=>{['discussion','medias','membres','live'].forEach(k=>{$('#g-tab-'+k).hidden=k!==name;const b=$(`[data-group-tab="${k}"]`);if(b)b.classList.toggle('alt',k!==name)})};
  $('#app').querySelectorAll('[data-group-tab]').forEach(b=>b.onclick=()=>switchTab(b.dataset.groupTab));
  $('#group-send').onsubmit=async ev=>{ev.preventDefault();const f=ev.currentTarget,body=f.body.value.trim();if(!body)return;const r=await db.rpc('send_efx_group_message',{p_group:groupId,p_body:body});if(r.error)return toast(r.error.message,1);f.reset();route()};
  $('#group-upload').onsubmit=async ev=>{ev.preventDefault();const f=ev.currentTarget,file=f.file.files[0];if(!file)return;if(file.size>100*1024*1024)return toast('Fichier limité à 100 Mo',1);const safe=file.name.replace(/[^\w.\- ]/g,'_'),path=`${groupId}/${user.id}/${Date.now()}_${safe}`;const up=await db.storage.from('group-media').upload(path,file,{contentType:file.type||'application/octet-stream',upsert:false});if(up.error)return toast(up.error.message,1);const ins=await db.from('discussion_group_media').insert({group_id:groupId,sender:user.id,file_name:file.name,file_path:path,mime_type:file.type||'application/octet-stream',file_size:file.size});if(ins.error)return toast(ins.error.message,1);toast('Média partagé');route()};
  let recorder=null,chunks=[];
  $('#group-record').onclick=async()=>{const btn=$('#group-record'),state=$('#group-record-state');if(recorder&&recorder.state==='recording'){recorder.stop();btn.textContent='🎙️ Vocal';return}if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Enregistrement vocal non pris en charge par ce navigateur',1);try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});recorder=new MediaRecorder(stream);chunks=[];recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onstop=async()=>{stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:recorder.mimeType||'audio/webm'}),ext=blob.type.includes('mp4')?'m4a':'webm',path=`${groupId}/${user.id}/${Date.now()}_voice.${ext}`;state.textContent='Envoi du message vocal…';const up=await db.storage.from('group-media').upload(path,blob,{contentType:blob.type,upsert:false});if(up.error){state.textContent='';return toast(up.error.message,1)}const ins=await db.rpc('send_efx_group_voice',{p_group:groupId,p_media_path:path,p_mime_type:blob.type});if(ins.error){state.textContent='';return toast(ins.error.message,1)}state.textContent='Message vocal envoyé';route()};recorder.start();btn.textContent='■ Arrêter';state.textContent='Enregistrement en cours…'}catch(e){toast(e.message||'Microphone inaccessible',1)}};
  $('#group-add-member')?.addEventListener('click',async()=>{const r=await db.rpc('list_efx_compatible_group_members',{p_group:groupId});if(r.error)return toast(r.error.message,1);if(!r.data.length)return toast('Aucun profil compatible à ajouter',1);const choices=r.data.map((m,i)=>`${i+1}. ${m.full_name||m.id} (${m.statut||'profil'})`).join('\n');const answer=prompt('Choisissez le numéro du membre à ajouter :\n'+choices);const n=Number(answer)-1;if(!Number.isInteger(n)||n<0||n>=r.data.length)return;const a=await db.rpc('manage_efx_group_member',{p_group:groupId,p_user:r.data[n].id,p_action:'add'});a.error?toast(a.error.message,1):(toast('Membre ajouté'),route())});
  $('#app').querySelectorAll('[data-member-action]').forEach(b=>b.onclick=async()=>{const action=b.dataset.memberAction;if(action==='remove'&&!confirm('Retirer ce membre du groupe ? Il devra recevoir une nouvelle invitation pour revenir.'))return;const r=await db.rpc('manage_efx_group_member',{p_group:groupId,p_user:b.dataset.memberId,p_action:action});r.error?toast(r.error.message,1):(toast('Rôle du membre mis à jour'),route())});
  $('#group-live').onclick=async()=>{const start=new Date(),title='LIVE · '+group.title;const r=await db.from('live_events').insert({title,event_type:'discussion',visibility:'all_members',group_id:groupId,room_url:'native://'+crypto.randomUUID(),starts_at:start.toISOString(),status:'live',created_by:user.id}).select('id').single();if(r.error)return toast(r.error.message,1);const members=await q(db.from('discussion_group_members').select('user_id').eq('group_id',groupId));if(members.length)await db.from('live_event_members').upsert(members.filter(x=>x.user_id!==user.id).map(x=>({event_id:r.data.id,user_id:x.user_id,response:'accepted'})));await liveOpenRoom(r.data.id)};
  switchTab('discussion');$('#group-log')?.scrollTo(0,$('#group-log').scrollHeight);
 }catch(x){set(`<div class="card"><h2>Accès au groupe impossible</h2><p>${esc(x.message||'Une erreur est survenue.')}</p><a class="btn" href="#/groupes">Retour aux groupes</a></div>`)}
};

// Postuler à une formation ou à un cours de répétition après abonnement.
R['postuler-enseignement']=async()=>{
 if(!user)return loginCard('Postuler à une affectation');if(!sub&&!admin)return set('<div class="card"><h2>Abonnement actif requis</h2><a class="btn" href="#/abonnement">S’abonner</a></div>');if(profile?.statut!=='enseignant'&&!admin)return set('<div class="card">Cette rubrique est réservée aux comptes enseignants.</div>');
 const forms=await q(db.from('forms').select('id,title,is_formation,niveaux').order('title'));const own=await q(db.from('teacher_assignments').select('*').eq('teacher_id',user.id).order('id',{ascending:false}));
 set(`<h2>Postuler à une formation ou un cours de répétition</h2><form id="teacher-apply" class="card"><label>Type<select name="assignment_type" id="ta-type"><option value="formation">Formation</option><option value="repetition">Cours de répétition</option></select></label><div id="ta-form"><label>Formation / cours<select name="form_id">${forms.filter(f=>f.is_formation).map(f=>`<option value="${f.id}">${esc(f.title)}</option>`).join('')}</select></label></div><div id="ta-repetition" hidden><label>Niveau<input name="level_key" placeholder="Ex. 1, 2, Terminale"></label><label>Classe (si applicable)<input name="class_key"></label></div><button class="btn">Envoyer ma candidature</button></form><h3>Mes demandes et affectations</h3>${own.map(a=>`<div class="card"><b>${esc(a.assignment_type==='formation'?'Formation':'Cours de répétition')}</b><span class="tag">${esc(a.status)}</span>${a.status==='proposed'?`<button class="btn sm" data-assignment="${a.id}" data-accept="true">Accepter</button><button class="btn sm alt" data-assignment="${a.id}" data-accept="false">Décliner</button>`:''}</div>`).join('')||'<p>Aucune demande.</p>'}`);
 $('#ta-type').onchange=()=>{$('#ta-form').hidden=$('#ta-type').value==='repetition';$('#ta-repetition').hidden=$('#ta-type').value!=='repetition'};
 $('#teacher-apply').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));const r=await db.from('teacher_assignments').insert({teacher_id:user.id,assignment_type:v.assignment_type,form_id:v.assignment_type==='formation'?+v.form_id:null,level_key:v.level_key||null,class_key:v.class_key||null,requested_by:user.id,status:'pending'});r.error?toast(r.error.message,1):(toast('Candidature envoyée à l’administrateur'),route())};
 $('#app').querySelectorAll('[data-assignment]').forEach(b=>b.onclick=async()=>{const r=await db.rpc('decide_teacher_assignment',{p_id:+b.dataset.assignment,p_accept:b.dataset.accept==='true'});r.error?toast(r.error.message,1):(toast('Réponse enregistrée'),route())});
};
R['inbox-enseignants']=async()=>{
 if(!admin)return set('<div class="card">Accès administrateur uniquement.</div>');const rows=await q(db.from('teacher_assignments').select('*').eq('status','pending').order('created_at'));const dossiers=await q(db.from('teacher_applications').select('*').order('created_at',{ascending:false}));const teachers=await q(db.from('teachers').select('user_id'));const teacherIds=new Set(teachers.map(x=>x.user_id));const users=await q(db.from('profiles').select('id,full_name,phone').in('id',[...teacherIds]));const fm=await q(db.from('forms').select('id,title,is_formation'));const um=new Map(users.map(x=>[x.id,x.full_name+' · '+(x.phone||'')]));const fMap=new Map(fm.map(x=>[x.id,x.title]));
 set(`<h2>Inbox · candidatures des enseignants</h2><h3>Dossiers enseignants enregistrés</h3>${dossiers.map(d=>`<article class="card"><b>${esc(um.get(d.user_id)||d.user_id)}</b><p>${esc(d.highest_qualification||'')} · ${esc((d.subjects||[]).join(', '))}</p><p>${esc(d.birth_place||'')} · ${esc(d.address||'')} · ${esc(d.contact_phone||'')}</p><p class="small">Qualifications : ${esc((d.qualifications||[]).join(', '))} · Expérience : ${esc(d.experience||'')}</p></article>`).join('')||'<p>Aucun dossier enseignant.</p>'}<h3>Demandes d’affectation en attente</h3>${rows.map(a=>`<div class="card"><b>${esc(um.get(a.teacher_id)||a.teacher_id)}</b><p>${esc(a.assignment_type==='formation'?(fMap.get(a.form_id)||'Formation'):'Répétition · '+(a.class_key||a.level_key||''))}</p><button class="btn sm" data-teacher-review="${a.id}" data-ok="1">Valider et proposer</button><button class="btn sm danger" data-teacher-review="${a.id}" data-ok="0">Refuser</button></div>`).join('')||'<p>Aucune candidature en attente.</p>'}<h3>Affecter directement un enseignant</h3><form id="teacher-assign" class="card"><label>Enseignant<select name="teacher_id">${users.filter(p=>p.id!==user.id&&teacherIds.has(p.id)).map(p=>`<option value="${p.id}">${esc(p.full_name||p.id)}</option>`).join('')}</select></label><label>Taux de rémunération (% du montant)<input name="rate_pct" type="number" min="0" max="100" step="0.5" value="0"></label><label>Type d’affectation<select name="assignment_type" id="admin-ta-type"><option value="formation">Formation</option><option value="repetition">Cours de répétition</option></select></label><div id="admin-ta-form"><label>Formation<select name="form_id">${fm.filter(f=>f.is_formation).map(f=>`<option value="${f.id}">${esc(f.title)}</option>`).join('')}</select></label></div><div id="admin-ta-rep" hidden><label>Niveau<input name="level_key" placeholder="Ex. 1, 2, Terminale"></label><label>Classe<input name="class_key"></label></div><button class="btn">Proposer l’affectation</button></form>`);
 $('#app').querySelectorAll('[data-teacher-review]').forEach(b=>b.onclick=async()=>{const r=await db.rpc('decide_teacher_assignment',{p_id:+b.dataset.teacherReview,p_accept:b.dataset.ok==='1'});r.error?toast(r.error.message,1):(toast('Décision enregistrée'),route())});
 $('#admin-ta-type').onchange=()=>{$('#admin-ta-form').hidden=$('#admin-ta-type').value==='repetition';$('#admin-ta-rep').hidden=$('#admin-ta-type').value!=='repetition'};$('#teacher-assign').onsubmit=async ev=>{ev.preventDefault();const v=Object.fromEntries(new FormData(ev.target));const r=await db.from('teacher_assignments').insert({teacher_id:v.teacher_id,assignment_type:v.assignment_type,form_id:v.assignment_type==='formation'?+v.form_id:null,level_key:v.level_key||null,class_key:v.class_key||null,requested_by:user.id,status:'proposed',...(+v.rate_pct>0?{rate_pct:+v.rate_pct}:{})});r.error?toast(r.error.message,1):(toast('Proposition envoyée à l’enseignant'),route())};
};


// Lecteur multimédia global du site : image, vidéo et audio.
function openMedia(src,type,caption){const modal=$('#media-viewer'),stage=$('#media-stage');if(!modal||!src)return;stage.innerHTML='';let el;if(type==='video'){el=document.createElement('video');el.controls=true;el.autoplay=true;el.playsInline=true;el.src=src}else if(type==='youtube'){el=document.createElement('iframe');el.src='https://www.youtube-nocookie.com/embed/'+src+'?autoplay=1';el.allow='autoplay; encrypted-media; picture-in-picture';el.allowFullscreen=true;el.style.cssText='width:min(1100px,96vw);height:min(70vh,620px);border:0'}else if(type==='pdf'){el=document.createElement('iframe');el.src=src;el.style.cssText='width:min(1100px,96vw);height:85vh;border:0;background:white'}else if(type==='audio'){el=document.createElement('audio');el.controls=true;el.autoplay=true;el.src=src}else{el=document.createElement('img');el.src=src;el.alt=caption||'Image'}stage.appendChild(el);$('#media-caption').textContent=caption||'';modal.hidden=false}
$('#media-viewer .media-close')?.addEventListener('click',()=>{const v=$('#media-stage video'),a=$('#media-stage audio');v?.pause();a?.pause();$('#media-stage').innerHTML='';$('#media-viewer').hidden=true});
$('#media-viewer')?.addEventListener('click',e=>{if(e.target.id==='media-viewer')$('#media-viewer .media-close').click()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#media-viewer .media-close')?.click();$('#avatar-crop').hidden=true}});
document.addEventListener('click',e=>{const yt=e.target.closest('[data-youtube]');if(yt){e.preventDefault();openMedia(yt.dataset.youtube,'youtube','Vidéo');return}const avatar=e.target.closest('#me img');if(avatar){e.preventDefault();openAvatarCrop(avUrl(profile?.avatar_path));return}const img=e.target.closest('main img, .car img, .hero img');if(img&&!img.closest('#avp')&&!img.closest('.avl')){e.preventDefault();openMedia(img.currentSrc||img.src,'image',img.alt);return}const vid=e.target.closest('main video');if(vid){e.preventDefault();openMedia(vid.currentSrc||vid.src,'video',vid.getAttribute('aria-label')||'Vidéo');return}const aud=e.target.closest('main audio');if(aud){e.preventDefault();openMedia(aud.currentSrc||aud.src,'audio','Audio');return}});
let cropImage=null;
function openAvatarCrop(url){if(!url)return;$('#crop-source').src=url;cropImage=new Image();cropImage.crossOrigin='anonymous';cropImage.src=url;$('#crop-zoom').value=1;$('#crop-source').style.transform='scale(1)';$('#avatar-crop').hidden=false}
$('#crop-zoom')?.addEventListener('input',e=>$('#crop-source').style.transform=`scale(${e.target.value})`);
document.querySelectorAll('#avatar-crop .crop-close').forEach(b=>b.addEventListener('click',()=>$('#avatar-crop').hidden=true));
$('#crop-save')?.addEventListener('click',async()=>{if(!user||!cropImage?.complete)return toast('Image non disponible',1);try{const S=512,c=document.createElement('canvas');c.width=c.height=S;const ctx=c.getContext('2d'),z=+$('#crop-zoom').value,m=Math.min(cropImage.naturalWidth,cropImage.naturalHeight)/z,sx=(cropImage.naturalWidth-m)/2,sy=(cropImage.naturalHeight-m)/2;ctx.drawImage(cropImage,sx,sy,m,m,0,0,S,S);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.9));await saveAvatar(blob);$('#avatar-crop').hidden=true;toast('Photo recadrée et enregistrée')}catch(x){toast(x.message||'Recadrage impossible',1)}});


// Contrôle d'accès transversal : visiteur sans compte et abonnement obligatoire.
const _routeBeforeAccess=route;
route=function(){const p=(location.hash.slice(2)||'accueil').split('/')[0];const visitor=(()=>{try{return sessionStorage.getItem('efx_entry_profile')==='visitor'}catch(e){return false}})();
 if(!user&&visitor&&!['accueil','connexion','inscription','confidentialite'].includes(p)){location.hash='#/inscription';set('<div class="card narrow"><h2>Inscription / connexion requise</h2><p>Le mode « Visiter simplement » ne donne accès à aucun contenu pédagogique ou collaboratif. Créez un compte ou connectez-vous pour continuer.</p><a class="btn" href="#/inscription">Créer un compte</a> <a class="btn alt" href="#/connexion">Se connecter</a></div>');return}
 if(user&&!admin&&['gestion','formation','formations','repetition','live','groupes','postuler-enseignement','enseignant','soumettre','projet','projet-nouveau','creer-etablissement','gestion-etablissement','candidature'].includes(p)&&!sub&&!(p==='groupes'&&profile?.is_establishment_manager)){set('<div class="card narrow"><h2>Abonnement actif requis</h2><p>Cette rubrique et ses fonctionnalités sont accessibles avec un abonnement actif.</p><a class="btn" href="#/abonnement">Voir les abonnements</a></div>');return}
 if(user&&!admin&&profile?.statut==='etablissement'&&['cours','culture','formations','formation','repetition','gestion','projets','projet','projet-nouveau','enseignant','postuler-enseignement'].includes(p)){location.hash='#/gestion-etablissement';return}
 if(user&&!admin&&p==='inscription') {location.hash='#/accueil';return}
 _routeBeforeAccess();};

// ---------- Démarrage (après la définition de toutes les pages) ----------
(()=>{const h=location.hash;if(/error_code=|error_description=/.test(h)){const p=new URLSearchParams(h.replace(/^#\/?/,'')),c=p.get('error_code'),d=(p.get('error_description')||'').replace(/\+/g,' ');
  history.replaceState(null,'',location.pathname+'#/connexion');
  setTimeout(()=>toast(c==='otp_expired'?'Ce lien a expiré ou a déjà été utilisé. Demandez-en un nouveau avec « Mot de passe oublié ? »':(d||'Lien invalide'),1,10000),400)}})();
// Choix initial du profil et consentement cookies.
(()=>{const gate=$('#entry-gate'),cookies=$('#cookie-consent');let chosen='';try{chosen=sessionStorage.getItem('efx_entry_profile')||''}catch(e){}if(!chosen)gate.hidden=false;try{if(!localStorage.getItem('efx_cookie_choice'))cookies.hidden=false}catch(e){cookies.hidden=false}gate?.querySelectorAll('[data-entry]').forEach(b=>b.onclick=()=>{const role=b.dataset.entry;try{sessionStorage.setItem('efx_entry_profile',role)}catch(e){}gate.hidden=true;if(role==='visitor'){try{localStorage.removeItem('efx_preferred_profile')}catch(e){}location.hash='#/accueil';toast('Mode visiteur : inscrivez-vous ou connectez-vous pour accéder aux contenus.')}else{try{localStorage.setItem('efx_preferred_profile',role==='teacher'?'enseignant':role)}catch(e){}location.hash=user?(role==='etablissement'?'#/creer-etablissement':'#/compte'):'#/inscription'}});const saveCookie=v=>{try{localStorage.setItem('efx_cookie_choice',v)}catch(e){}cookies.hidden=true};$('#cookies-accept')?.addEventListener('click',()=>saveCookie('accepted'));$('#cookies-refuse')?.addEventListener('click',()=>saveCookie('essential-only'));})();
if('serviceWorker' in navigator&&/^https?:/.test(location.protocol))navigator.serviceWorker.register('sw.js').catch(()=>{});
const themeNow=()=>document.documentElement.getAttribute('data-theme')||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light');
function drawTheme(){const b=$('#thm');if(b)b.textContent=themeNow()==='dark'?'☀':'☾';const m=document.querySelector('meta[name=theme-color]');if(m)m.content=themeNow()==='dark'?'#17130a':'#b8860b'}
$('#thm').onclick=()=>{const t=themeNow()==='dark'?'light':'dark';document.documentElement.setAttribute('data-theme',t);try{localStorage.setItem('efx_theme',t)}catch(x){}drawTheme()};
drawTheme();
if(devAdmin())document.querySelectorAll('.adm-link').forEach(a=>a.hidden=false);
if(db)db.auth.onAuthStateChange((e,s)=>{
  if(e==='TOKEN_REFRESHED')return;
  const id=s?.user?.id||null;
  if(e==='SIGNED_IN'&&id&&id===_uid)return; // simple retour sur l'onglet (ex. après le choix d'un fichier) : on ne recharge pas la page
  setTimeout(async()=>{_uid=id;await setUser(s?.user);if(e==='PASSWORD_RECOVERY')location.hash='#/nouveau-mot-de-passe';else route()},0)});
// ===== EFX v4 : matricules, épreuves en ligne, rattrapage, notes, paie, primes, tarifs, cahier des charges =====
(()=>{
const fdt=d=>new Date(d).toLocaleString(LOC,{dateStyle:'short',timeStyle:'short'});
const num=x=>String(+(+x).toFixed(2));
const denied='<div class="card narrow"><h2>Accès refusé</h2><p>Cette rubrique est réservée aux membres de l’espace concerné.</p><a class="btn" href="#/accueil">Accueil</a></div>';
const needSub=t=>{if(!user){loginCard(t);return true}if(!sub&&!admin){set('<div class="card narrow"><h2>Abonnement actif requis</h2><p>Cette rubrique est réservée aux abonnés.</p><a class="btn" href="#/abonnement">S’abonner</a></div>');return true}return false};
const keyOf=arg=>decodeURIComponent(arg||'');
const link=(p,k)=>`#/${p}/${encodeURIComponent(k)}`;
async function spaceRole(key){
  if(admin)return'teacher';
  const[t,s]=await Promise.all([db.rpc('efx_space_teacher',{p_space:key}),db.rpc('efx_space_student',{p_space:key})]);
  return t.data?'teacher':s.data?'student':null;
}
async function spaceTitle(key){
  const[k,v]=[key.split(':')[0],key.split(':').slice(1).join(':')];
  if(k==='f'){const f=(await q(db.from('forms').select('title').eq('id',+v)))[0];return f?f.title:'Formation '+v}
  return 'Cours de répétition · '+(/^N\d$/.test(v)?'Niveau '+v.slice(1):v);
}
const imgPath=b=>{const m=/^\[\[img:([^\]|]+)/.exec(b||'');return m?m[1]:null};
async function openStored(path,title){
  const r=await db.storage.from('docs').createSignedUrl(path,3600);
  if(r.error||!r.data?.signedUrl)return toast('Fichier inaccessible',1);
  /\.(jpe?g|png|webp|gif)$/i.test(path)?openMedia(r.data.signedUrl,'image',title):window.open(r.data.signedUrl,'_blank','noopener');
}
const safeName=n=>String(n).replace(/[^\w.\-]/g,'_');
async function upDocs(file){
  const p='epreuves/'+user.id+'/'+Date.now()+'-'+safeName(file.name),u=await db.storage.from('docs').upload(p,file);
  if(u.error)throw u.error;return p;
}
const bar=(key,cur)=>`<p class="row" style="margin:.5rem 0"><a class="btn sm alt" href="#/espace/${encodeURIComponent(key)}">🏠 Page de l’espace</a><a class="btn sm ${cur==='e'?'':'alt'}" href="${link('epreuves',key)}">📝 Évaluation</a><a class="btn sm ${cur==='n'?'':'alt'}" href="${link('notes',key)}">📊 Notes</a>${admin?`<a class="btn sm ${cur==='v'?'':'alt'}" href="${link('evaluations',key)}">⭐ Évaluation des membres</a>`:''}</p>`;

// ---------- Tarifs d'abonnement dynamiques ----------
async function loadPlans(){
  if(!db)return;
  try{
    const r=await db.from('plan_prices').select('*');
    if(!r.error&&r.data&&r.data.length){const m=new Map(r.data.map(x=>[x.id,x]));ALLPLANS.forEach(p=>{const x=m.get(p.id);if(x){p.price=x.price;p.label=x.label;p.months=x.months}})}
    const c=await db.from('plan_criteria').select('*');
    window.EFX_CRIT=Object.fromEntries((c.data||[]).map(x=>[x.audience,x.body]));
  }catch(e){console.error(e)}
}
const _AB=R.abonnement;
R.abonnement=async sel=>{
  await _AB(sel);
  const crit=a=>window.EFX_CRIT&&window.EFX_CRIT[a]?`<p class="small">${esc(window.EFX_CRIT[a])}</p>`:'';
  if(!user)return $('#app').insertAdjacentHTML('beforeend',`<h3 class="sep">Formules enseignants</h3>${crit('enseignant')}<div class="grid">${PLANS_ENS.map(planCard).join('')}</div><h3 class="sep">Formules établissements</h3>${crit('etablissement')}<div class="grid">${PLANS_ETAB.map(planCard).join('')}</div>`);
  const a=profile?.statut==='enseignant'?'enseignant':(profile?.statut==='etablissement'||profile?.is_establishment_manager)?'etablissement':'';
  if(a&&window.EFX_CRIT&&window.EFX_CRIT[a])$('#app').insertAdjacentHTML('beforeend',`<div class="card narrow"><h3>Critères d’abonnement</h3>${crit(a)}</div>`);
};

// ---------- Mon compte : matricule + rémunération ----------
const _CO=R.compte;
R.compte=async()=>{
  await _CO();
  if(!user||!db||!$('#app'))return;
  let h='';
  const m=(await db.rpc('efx_my_matricule')).data;
  if(m)h+=`<div class="card"><h3>Mon matricule</h3><p style="font-size:1.3rem"><b>${esc(m)}</b></p><p class="small">Unique et personnel, il reste le même dans tous vos espaces. Il vous identifie dans les listes de notes, les attestations et les certificats.</p></div>`;
  if(profile?.statut==='enseignant'&&!admin){
    const[as,pay,bo,fs]=await Promise.all([q(db.from('teacher_assignments').select('*').eq('teacher_id',user.id).eq('status','accepted')),q(db.from('teacher_payroll').select('*').eq('teacher_id',user.id).order('period',{ascending:false})),q(db.from('teacher_bonuses').select('*').eq('user_id',user.id).order('id',{ascending:false})),q(db.from('forms').select('id,title'))]);
    const fm=new Map(fs.map(f=>[f.id,f.title])),lab=a=>a.assignment_type==='formation'?(fm.get(a.form_id)||'Formation'):'Répétition · '+(a.class_key||('Niveau '+a.level_key));
    const due=pay.filter(x=>x.status!=='paid').reduce((s,x)=>s+(+x.amount),0)+bo.filter(x=>x.status!=='paid').reduce((s,x)=>s+(+x.amount),0);
    h+=`<div class="card"><h3>Ma rémunération</h3>${as.length?`<div class="tw"><table><tr><th>Affectation</th><th>Taux</th></tr>${as.map(a=>`<tr><td>${esc(lab(a))}</td><td>${num(a.rate_pct||0)} %</td></tr>`).join('')}</table></div>`:'<p class="small">Aucune affectation active.</p>'}<p class="ok">Reste à percevoir : ${fmt(due)}</p>${pay.length?`<h4>Gains mensuels</h4><div class="tw"><table><tr><th>Mois</th><th>Montant</th><th>État</th></tr>${pay.map(x=>`<tr><td>${new Date(x.period).toLocaleDateString(LOC,{month:'long',year:'numeric'})}</td><td>${fmt(x.amount)}</td><td>${x.status==='paid'?'payé':'à payer'}</td></tr>`).join('')}</table></div>`:''}${bo.length?`<h4>Primes</h4><div class="tw"><table><tr><th>Date</th><th>Motif</th><th>Montant</th><th>État</th></tr>${bo.map(x=>`<tr><td>${dt(x.created_at)}</td><td>${esc(x.reason||'')}</td><td>${fmt(x.amount)}</td><td>${x.status==='paid'?'payée':'validée'}</td></tr>`).join('')}</table></div>`:''}<p class="small">Le gain mensuel est calculé à partir de votre premier téléversement dans l’espace, tant que vous y êtes affecté. Seul l’administrateur valide les primes et les paiements.</p></div>`;
  }
  if(h)$('#app').insertAdjacentHTML('beforeend',h);
};

// ---------- Boutons Évaluation dans les pages de formation / répétition ----------
async function evalCard(key,hash){
  if(!user||location.hash!==hash||!$('#app h2'))return;
  const role=await spaceRole(key);if(!role||location.hash!==hash)return;
  $('#app').insertAdjacentHTML('beforeend',`<div class="card"><h3>Évaluations</h3>${bar(key,'')}<p class="small">${role==='teacher'?'Créez des épreuves, corrigez et publiez les notes.':'Passez vos épreuves et consultez vos notes.'}</p></div>`);
}
const _FO=R.formation;
R.formation=async id=>{const h=location.hash;await _FO(id);await evalCard('f:'+(+id),h)};
const _RE=R.repetition;
R.repetition=async()=>{
  const h=location.hash;await _RE();
  if(!user||location.hash!==h||!$('#app h2')||(!sub&&!admin))return;
  if(!admin&&profile?.statut!=='enseignant'&&!_rep)return;
  let keys=[];
  if(admin)keys=[...CLASSES.primaire,...CLASSES.lycee,'N1','N2','N3','N4','N5'];
  else if(profile?.statut==='enseignant'){const as=await q(db.from('teacher_assignments').select('class_key,level_key').eq('teacher_id',user.id).eq('assignment_type','repetition').eq('status','accepted'));keys=[...new Set(as.flatMap(a=>[a.class_key,a.level_key&&a.level_key!=='all'?'N'+a.level_key:null]).filter(Boolean))]}
  else keys=[profile?.statut==='eleve'?profile.classe:'N'+profile?.niveau].filter(Boolean);
  if(!keys.length)return;
  $('#app').insertAdjacentHTML('beforeend',`<div class="card"><h3>Évaluations</h3><div class="grid">${keys.map(k=>`<div class="card"><b>${esc(/^N\d$/.test(k)?'Niveau '+k.slice(1):k)}</b><br><a class="btn sm" href="${link('espace','r:'+k)}">Ouvrir l’espace</a></div>`).join('')}</div></div>`);
};

// ---------- Épreuves : liste + création ----------
R.epreuves=async arg=>{
  if(need()||needSub('Évaluation'))return;
  const key=keyOf(arg),role=await spaceRole(key);
  if(!key||!role)return set(denied);
  await db.rpc('efx_settle_missed',{p_space:key});
  const[title,exams]=await Promise.all([spaceTitle(key),q(db.from('exams').select('*').eq('space_key',key).order('closes_at',{ascending:false}))]);
  const ids=exams.map(e=>e.id);
  let results=[],mks=[],ans=[];
  if(role==='student'&&ids.length)[results,mks,ans]=await Promise.all([q(db.from('exam_results').select('*').eq('student_id',user.id).in('exam_id',ids)),q(db.from('makeup_requests').select('*').eq('student_id',user.id).in('exam_id',ids)),q(db.from('exam_answers').select('exam_id,makeup').eq('student_id',user.id).in('exam_id',ids))]);
  const now=Date.now(),st=e=>now<new Date(e.opens_at)?'À venir':now<=new Date(e.closes_at)?'En cours':'Terminée';
  const row=e=>{
    let extra='';
    if(role==='student'){
      const r=results.find(x=>x.exam_id===e.id),mk=mks.find(x=>x.exam_id===e.id),hasMain=ans.some(x=>x.exam_id===e.id&&!x.makeup),left=new Date(e.closes_at).getTime()+48*36e5-now;
      if(r)extra=`<span class="ok">Note : ${num(r.total)} / 20</span>${r.is_makeup?' <span class="tag">rattrapage</span>':''}${r.is_auto?' <span class="tag">absence : 2/20</span>':''}`;
      else if(now>new Date(e.closes_at)&&!hasMain&&!mk&&left>0)extra=`<button class="btn sm danger" data-mk="${e.id}">Rattrapage (${Math.ceil(left/36e5)} h restantes)</button>`;
      else if(mk&&now<=new Date(mk.closes_at))extra='<span class="tag">rattrapage en cours</span>';
    }
    return `<div class="card"><h3>${esc(e.title)}</h3><p class="small">${fdt(e.opens_at)} → ${fdt(e.closes_at)} · ${e.duration_min} min · <span class="tag">${st(e)}</span></p><p>${extra}</p><a class="btn sm" href="#/epreuve/${e.id}">${role==='teacher'?'Ouvrir / corriger':'Ouvrir'}</a></div>`;
  };
  const recent=exams.some(e=>now-new Date(e.created_at)<14*864e5);
  set(`<h2>Évaluation · ${esc(title)}</h2>${bar(key,'e')}${role==='teacher'&&!admin&&!recent?'<div class="card" style="border-color:var(--ko)"><b>Rappel :</b> chaque enseignant doit évaluer les élèves/étudiants de son espace au moins une fois toutes les 2 semaines.</div>':''}
  ${role==='teacher'?`<details class="card"><summary><b>➕ Nouvelle épreuve</b></summary><form id="ex-new"><label>Intitulé<input name="title" required></label><label>Épreuve (PDF ou image)<input name="file" type="file" accept="application/pdf,image/*" required></label><div class="fields"><label>Durée (minutes)<input name="dur" type="number" min="5" max="600" required value="60"></label><label>Début<input name="opens" type="datetime-local" required></label></div><label>Questions : une par ligne, « numéro ; barème » (le total doit faire 20)<textarea name="qs" rows="5" required placeholder="1 ; 5&#10;2 ; 5&#10;3 ; 10"></textarea></label><label>Questions dont la réponse est une image (schéma) : numéros séparés par une virgule. Laissez vide si toutes les réponses sont écrites.<input name="imgs" placeholder="ex. 2, 4"></label><label>Question bonus : barème (0 à 2 points)<input name="bonus" type="number" min="0" max="2" step="0.25" value="0"></label><label>Énoncé de la question bonus (obligatoire si le barème est supérieur à 0)<textarea name="bonus_txt" rows="3"></textarea></label><label class="row" style="align-items:center;gap:.5rem"><input type="checkbox" name="bonus_img" style="width:auto"> La réponse à la question bonus est une image</label><button class="btn">Créer l’épreuve</button></form></details>`:''}
  <div class="grid">${exams.map(row).join('')||'<p>Aucune épreuve pour le moment.</p>'}</div>`);
  if(role==='teacher'){
    const d=new Date();d.setMinutes(d.getMinutes()-d.getTimezoneOffset());$('#ex-new [name=opens]').value=d.toISOString().slice(0,16);
    $('#ex-new').onsubmit=async ev=>{
      ev.preventDefault();const f=ev.target,v=Object.fromEntries(new FormData(f));
      const qs=v.qs.split(/\r?\n/).map(l=>l.trim()).filter(Boolean).map(l=>{const[a,b]=l.split(/[;,]/).map(x=>x.trim());return{num:a,quota:+String(b||'').replace(',','.')}});
      if(!qs.length||qs.some(x=>!x.num||!(x.quota>0)))return toast('Format des questions : « numéro ; barème »',1);
      if(new Set(qs.map(x=>x.num)).size!==qs.length)return toast('Numéros de questions en double',1);
      if(Math.abs(qs.reduce((s,x)=>s+x.quota,0)-20)>.001)return toast('La somme des barèmes doit faire 20',1);
      const bonus=Math.min(2,Math.max(0,+v.bonus||0)),file=f.file.files[0];if(!file)return toast('Joignez l’épreuve',1);
      const imgs=new Set(String(v.imgs||'').split(/[;,\s]+/).map(x=>x.trim()).filter(Boolean));
      if([...imgs].some(n=>!qs.some(x=>x.num===n)))return toast('Un numéro de question « image » ne figure pas dans la liste des questions',1);
      if(bonus>0&&!String(v.bonus_txt||'').trim())return toast('Saisissez l’énoncé de la question bonus',1);
      try{
        const path=await upDocs(file),op=new Date(v.opens),cl=new Date(op.getTime()+(+v.dur)*6e4);
        const r=await db.from('exams').insert({space_key:key,title:v.title.trim(),file_path:path,duration_min:+v.dur,opens_at:op.toISOString(),closes_at:cl.toISOString(),bonus_quota:bonus,teacher_id:user.id}).select('id').single();
        if(r.error)throw r.error;
        const rows=qs.map(x=>({exam_id:r.data.id,num:x.num,quota:x.quota,is_bonus:false,is_image:imgs.has(x.num)}));
        if(bonus>0)rows.push({exam_id:r.data.id,num:'Bonus',quota:bonus,is_bonus:true,is_image:!!v.bonus_img,statement:String(v.bonus_txt).trim()});
        const r2=await db.from('exam_questions').insert(rows);if(r2.error)throw r2.error;
        toast('Épreuve créée');route();
      }catch(x){toast(x.message||'Erreur',1)}
    };
  }
  $('#app').querySelectorAll('[data-mk]').forEach(b=>b.onclick=async()=>{const r=await db.rpc('efx_request_makeup',{p_exam:+b.dataset.mk});r.error?toast(r.error.message,1):(toast('Rattrapage ouvert : composez maintenant'),location.hash='#/epreuve/'+b.dataset.mk)});
};

// ---------- Une épreuve : composer (élève) / corriger (enseignant) ----------
R.epreuve=async id=>{
  if(need()||needSub('Épreuve'))return;
  id=+id;const e=(await q(db.from('exams').select('*').eq('id',id)))[0];
  if(!e)return set('<div class="card"><p>Épreuve introuvable.</p></div>');
  const role=await spaceRole(e.space_key);if(!role)return set(denied);
  const[title,qs]=await Promise.all([spaceTitle(e.space_key),q(db.from('exam_questions').select('*').eq('exam_id',id).order('id'))]);
  const now=Date.now(),opens=new Date(e.opens_at).getTime(),closes=new Date(e.closes_at).getTime();
  let h=`<p><a class="small" href="${link('epreuves',e.space_key)}">← ${esc(title)}</a></p><h2>${esc(e.title)}</h2><p class="small">${fdt(e.opens_at)} → ${fdt(e.closes_at)} · ${e.duration_min} min · ${qs.filter(x=>!x.is_bonus).map(x=>'Q'+esc(x.num)+' ('+num(x.quota)+')').join(' · ')}${e.bonus_quota>0?' · bonus '+num(e.bonus_quota):''}</p><p>${e.file_path?'<button class="btn" id="ex-open">📄 Ouvrir l’épreuve</button>':''} ${e.status==='published'&&e.corrected_path?'<button class="btn alt" id="ex-corr">✅ Épreuve corrigée</button>':''}</p>`;
  let tick=null;
  if(role==='student'){
    const[mine,mk,res]=await Promise.all([q(db.from('exam_answers').select('*').eq('exam_id',id).eq('student_id',user.id)),q(db.from('makeup_requests').select('*').eq('exam_id',id).eq('student_id',user.id)),q(db.from('exam_results').select('*').eq('exam_id',id).eq('student_id',user.id))]);
    const m=mk[0],inMain=now>=opens&&now<=closes,inMk=m&&now>=new Date(m.opens_at)&&now<=new Date(m.closes_at),end=inMain?closes:inMk?new Date(m.closes_at).getTime():0;
    const sb=(await q(db.from('exam_submissions').select('exam_id').eq('exam_id',id).eq('student_id',user.id)))[0];
    if(res[0])h+=`<div class="card"><h3>Ma note : ${num(res[0].total)} / 20</h3>${res[0].is_makeup?'<p class="small">Rattrapage : la question bonus n’est pas comptée.</p>':''}${res[0].is_auto?'<p class="small">Note attribuée automatiquement (absence sans rattrapage). Seul l’administrateur peut la modifier.</p>':''}</div>`;
    if(end){
      const am=new Map(mine.map(a=>[a.question_id,a.body])),imgUrl={};
      for(const a of mine){const ip=imgPath(a.body);if(ip)imgUrl[a.question_id]=await voiceUrl(ip)}
      const qHtml=x=>{
        const lab=x.is_bonus?'Question bonus (facultative, '+num(x.quota)+' pt max)':'Question '+esc(x.num)+' ('+num(x.quota)+' pts)',en=x.is_bonus&&x.statement?`<div class="card" style="margin:.3rem 0"><b>Énoncé :</b><p style="white-space:pre-line">${esc(x.statement)}</p></div>`:'';
        if(x.is_image)return `<label>${lab} : réponse en image (schéma)${en}<input type="file" name="q${x.id}" accept="image/*"></label>${imgUrl[x.id]?`<img class="cm-img" src="${esc(imgUrl[x.id])}" alt="Réponse enregistrée" data-open="${esc(imgUrl[x.id])}" data-n="Ma réponse"><p class="small">Image enregistrée. Choisissez un autre fichier pour la remplacer.</p>`:''}`;
        return `<label>${lab}${en}<textarea name="q${x.id}" rows="4">${esc(am.get(x.id)||'')}</textarea></label>`;
      };
      if(sb)h+=`<div class="card"><h3>✅ Réponses envoyées</h3><p>Vos réponses ont été transmises à l’enseignant. Vous ne pouvez plus les modifier. Votre note apparaîtra dans « Notes » après la correction.</p></div>`;
      else{
        h+=`<div class="card"><p>Temps restant : <b id="tmr"></b></p><form id="ex-ans">${qs.map(qHtml).join('')}<div class="row"><button class="btn alt" type="submit">Enregistrer mes réponses</button><button class="btn" type="button" id="ex-send">📤 Envoyer mes réponses</button></div></form><p class="small">Enregistrez autant de fois que nécessaire. « Envoyer mes réponses » est définitif : l’enseignant peut alors les corriger et vous ne pouvez plus les modifier.</p></div>`;
        tick=end;
      }
    }else if(!res[0]&&now<opens)h+=`<p>L’épreuve ouvre le ${fdt(e.opens_at)}.</p>`;
    else if(!res[0]&&now>closes)h+=`<p>La période de réponse est terminée. ${mine.length?'Votre copie attend la correction.':''}</p>`;
  }else{
    const[ros,an,sc,rs,sbs]=await Promise.all([db.rpc('efx_space_roster',{p_space:e.space_key}),q(db.from('exam_answers').select('*').eq('exam_id',id)),q(db.from('exam_scores').select('*').eq('exam_id',id)),q(db.from('exam_results').select('*').eq('exam_id',id)),q(db.from('exam_submissions').select('*').eq('exam_id',id))]);
    const rm=new Map((ros.data||[]).map(r=>[r.user_id,r])),by=new Map(),sent=new Set(sbs.map(x=>x.student_id)),imgs=new Map();
    an.forEach(a=>{if(!by.has(a.student_id))by.set(a.student_id,[]);by.get(a.student_id).push(a)});
    for(const a of an){const ip=imgPath(a.body);if(ip&&!imgs.has(ip))imgs.set(ip,await voiceUrl(ip))}
    const ansHtml=b=>{const ip=imgPath(b);if(ip){const u=imgs.get(ip);return u?`<img class="cm-img" src="${esc(u)}" alt="Réponse en image" data-open="${esc(u)}" data-n="Réponse">`:'<em>Image indisponible</em>'}return `<p style="white-space:pre-line">${esc(b||'(sans réponse)')}</p>`};
    const can=st_=>now>closes||sent.has(st_),pts=(st_,qid)=>sc.find(x=>x.student_id===st_&&x.question_id===qid)?.points;
    if(now<=closes)h+=`<div class="card"><p>Épreuve en cours jusqu’à ${fdt(e.closes_at)}. Les copies déjà envoyées par les élèves peuvent être corrigées dès maintenant ; les autres le seront à la fin du temps.</p></div>`;
    h+=`<h3>Correction (${by.size} copie${by.size>1?'s':''})</h3>${[...by.entries()].map(([st_,list])=>{const r=rm.get(st_),res=rs.find(x=>x.student_id===st_),mkOnly=list.every(a=>a.makeup),ok=can(st_);return `<div class="card"><b>${esc(r?.matricule||'—')}</b>${admin&&r?.full_name?' · '+esc(r.full_name):''} ${mkOnly?'<span class="tag">rattrapage</span>':''} ${sent.has(st_)?'<span class="tag">envoyée</span>':'<span class="tag">en cours de rédaction</span>'} ${res?`<span class="ok">publiée : ${num(res.total)}/20</span>`:''}${ok?qs.filter(x=>!(x.is_bonus&&mkOnly)).map(x=>{const a=list.find(y=>y.question_id===x.id),p=pts(st_,x.id);return `<div class="card" style="margin:.5rem 0"><div class="small">Question ${esc(x.num)}${x.is_image?' (image)':''} · barème ${num(x.quota)}</div>${x.is_bonus&&x.statement?`<p class="small" style="white-space:pre-line"><b>Énoncé :</b> ${esc(x.statement)}</p>`:''}${ansHtml(a?.body)}<label>Points<input type="number" min="0" max="${x.quota}" step="0.25" data-st="${st_}" data-q="${x.id}" value="${p??''}" placeholder="0 – ${num(x.quota)}"></label></div>`}).join(''):'<p class="small">Copie en cours de rédaction : correction possible dès que l’élève l’envoie ou à la fin du temps.</p>'}</div>`}).join('')||'<p>Aucune copie remise.</p>'}
    <button class="btn" id="ex-pub">Terminer la correction et publier les notes</button><p class="small">La note /20 est calculée automatiquement (bonus ajouté si validé, plafonné à 20, hors rattrapage) et insérée dans « Notes ». Seules les copies envoyées ou arrivées à échéance, entièrement notées, sont publiées.</p>
    ${e.status==='published'?`<form id="ex-corrup" class="card"><label>Envoyer l’épreuve corrigée aux élèves/étudiants<input type="file" name="file" accept="application/pdf,image/*" required></label><button class="btn sm">Envoyer</button></form>`:''}<p><a class="btn alt" href="${link('notes',e.space_key)}">Voir les notes de l’espace</a></p>`;
  }
  set(h);
  $('#app').onclick=ev=>{const im=ev.target.closest('[data-open]');if(im)openMedia(im.dataset.open,'image',im.dataset.n)};
  $('#ex-open')?.addEventListener('click',()=>openStored(e.file_path,e.title));
  $('#ex-corr')?.addEventListener('click',()=>openStored(e.corrected_path,e.title+' (corrigé)'));
  if(tick){
    const t=$('#tmr'),run=()=>{const l=tick-Date.now();if(!$('#tmr'))return;if(l<=0){toast('Temps écoulé');return route()}const s=Math.floor(l/1000);t.textContent=`${Math.floor(s/3600)?Math.floor(s/3600)+' h ':''}${String(Math.floor(s%3600/60)).padStart(2,'0')} min ${String(s%60).padStart(2,'0')} s`;setTimeout(run,1000)};run();
    const saveAll=async()=>{
      const f=$('#ex-ans');let n=0;
      for(const x of qs){
        const el=f.elements['q'+x.id];if(!el)continue;let body;
        if(x.is_image){const file=el.files&&el.files[0];if(!file)continue;if(!file.type.startsWith('image/'))throw new Error('La question '+x.num+' attend une image');if(file.size>12*1024*1024)throw new Error('Image trop lourde (12 Mo maximum)');const up=await fileUp(file,'exams/'+id);body=`[[img:${up.path}]]`}
        else{body=el.value.trim();if(!body)continue}
        const r=await db.rpc('efx_submit_answer',{p_exam:id,p_question:x.id,p_body:body});if(r.error)throw r.error;n++;
      }
      return n;
    };
    $('#ex-ans').onsubmit=async ev=>{ev.preventDefault();try{const n=await saveAll();toast(n?'Réponses enregistrées':'Aucune réponse à enregistrer');if(n)route()}catch(x){toast(x.message||'Erreur',1)}};
    $('#ex-send').onclick=async()=>{if(!confirm('Envoyer définitivement vos réponses ? Vous ne pourrez plus les modifier.'))return;try{await saveAll();const r=await db.rpc('efx_finalize_answers',{p_exam:id});if(r.error)throw r.error;toast('Réponses envoyées à l’enseignant');route()}catch(x){toast(x.message||'Erreur',1)}};
  }
  $('#app').querySelectorAll('[data-st]').forEach(i=>i.onchange=async()=>{if(i.value==='')return;const r=await db.rpc('efx_grade',{p_exam:id,p_question:+i.dataset.q,p_student:i.dataset.st,p_points:+i.value});r.error?toast(r.error.message,1):toast('Points enregistrés')});
  $('#ex-pub')?.addEventListener('click',async()=>{const r=await db.rpc('efx_publish_exam',{p_exam:id});r.error?toast(r.error.message,1):(toast(r.data+' note(s) publiée(s)'),route())});
  $('#ex-corrup')?.addEventListener('submit',async ev=>{ev.preventDefault();try{const p=await upDocs(ev.target.file.files[0]);const r=await db.from('exams').update({corrected_path:p}).eq('id',id);if(r.error)throw r.error;toast('Épreuve corrigée envoyée');route()}catch(x){toast(x.message,1)}});
};

// ---------- Notes de l'espace + PDF ----------
const avgOf=rows=>{const m=new Map();rows.forEach(r=>{const a=m.get(r.matricule)||[];a.push(+r.total);m.set(r.matricule,a)});return [...m.entries()]};
async function notesPdf(title,rows){
  const doc=pdfNew(false);if(!doc)return;
  let y=await pdfHead(doc);
  doc.setFont('helvetica','bold');doc.setFontSize(13);doc.text(T_('Notes : '+title),14,y);y+=9;
  const ex=[...new Map(rows.map(r=>[r.exam_id,r])).values()];
  for(const e of ex){
    y=pdfSec(doc,y,e.exam_title+' ('+new Date(e.exam_date).toLocaleDateString('fr-FR')+')');
    doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text(T_('Matricule'),16,y);doc.text(T_('Note / 20'),90,y);y+=6;
    doc.setFont('helvetica','normal');
    for(const r of rows.filter(x=>x.exam_id===e.exam_id)){
      if(y>PG.H-20){doc.addPage();y=20}
      doc.text(String(r.matricule||'—'),16,y);doc.text(num(r.total)+(r.is_makeup?'  '+T_('(rattrapage)'):''),90,y);y+=5.5;
    }
    y+=4;
  }
  y=pdfSec(doc,y,'Moyenne générale (note finale)');doc.setFont('helvetica','bold');doc.setFontSize(10);doc.text(T_('Matricule'),16,y);doc.text(T_('Moyenne / 20'),90,y);y+=6;doc.setFont('helvetica','normal');
  for(const[m,a]of avgOf(rows)){if(y>PG.H-20){doc.addPage();y=20}doc.text(String(m||'—'),16,y);doc.text(num(a.reduce((s,x)=>s+x,0)/a.length),90,y);y+=5.5}
  pdfFoot(doc);doc.save('notes-'+safeName(title)+'.pdf');
}
R.notes=async arg=>{
  if(need()||needSub('Notes'))return;
  const key=keyOf(arg),role=await spaceRole(key);if(!key||!role)return set(denied);
  await db.rpc('efx_settle_missed',{p_space:key});
  const title=await spaceTitle(key);
  if(role==='student'){
    const rs=await q(db.from('exam_results').select('*,exams(title,closes_at,space_key)').eq('student_id',user.id));
    const mine=rs.filter(r=>r.exams?.space_key===key).sort((a,b)=>new Date(b.exams.closes_at)-new Date(a.exams.closes_at));
    return set(`<h2>Notes · ${esc(title)}</h2>${bar(key,'n')}${mine.length?`<div class="card"><b>Moyenne générale : ${num(mine.reduce((s,r)=>s+(+r.total),0)/mine.length)} / 20</b><br><span class="small">Moyenne de toutes les évaluations de l’espace : c’est la note finale inscrite sur votre attestation ou certificat.</span></div>`:''}<div class="tw"><table><tr><th>Épreuve</th><th>Date</th><th>Note</th><th></th></tr>${mine.map(r=>`<tr><td>${esc(r.exams.title)}</td><td>${dt(r.exams.closes_at)}</td><td><b>${num(r.total)} / 20</b></td><td>${r.is_makeup?'rattrapage':''}${r.is_auto?' absence':''}</td></tr>`).join('')||'<tr><td colspan="4">Aucune note publiée.</td></tr>'}</table></div>`);
  }
  const g=await db.rpc('efx_space_grades',{p_space:key});if(g.error)return set(`<div class="card">${esc(g.error.message)}</div>`);
  const rows=g.data||[];
  set(`<h2>Notes · ${esc(title)}</h2>${bar(key,'n')}<p><button class="btn" id="n-pdf" ${rows.length?'':'disabled'}>📄 PDF des notes (par matricule)</button></p>${rows.length?`<h3>Moyennes générales (note finale)</h3><div class="tw"><table><tr><th>Matricule</th><th>Moyenne / 20</th><th>Évaluations</th></tr>${avgOf(rows).map(([m,a])=>`<tr><td>${esc(m||'—')}</td><td><b>${num(a.reduce((s,x)=>s+x,0)/a.length)}</b></td><td>${a.length}</td></tr>`).join('')}</table></div>`:''}${[...new Map(rows.map(r=>[r.exam_id,r])).values()].map(e=>`<h3>${esc(e.exam_title)} <span class="small">${dt(e.exam_date)}</span></h3><div class="tw"><table><tr><th>Matricule</th><th>Note / 20</th><th></th>${admin?'<th>Action</th>':''}</tr>${rows.filter(r=>r.exam_id===e.exam_id).map(r=>`<tr><td>${esc(r.matricule||'—')}</td><td><b>${num(r.total)}</b></td><td>${r.is_makeup?'rattrapage':''}${r.is_auto?' absence (2/20 auto)':''}</td>${admin?`<td><button class="btn sm alt" data-set="${r.exam_id}|${r.student_id}|${r.total}">Modifier</button></td>`:''}</tr>`).join('')}</table></div>`).join('')||'<p>Aucune note publiée.</p>'}`);
  $('#n-pdf')?.addEventListener('click',()=>notesPdf(title,rows));
  $('#app').querySelectorAll('[data-set]').forEach(b=>b.onclick=async()=>{const[ex,st,cur]=b.dataset.set.split('|'),v=prompt('Nouvelle note /20',cur);if(v===null)return;const n=+String(v).replace(',','.');if(!(n>=0&&n<=20))return toast('Note invalide',1);const r=await db.rpc('efx_admin_set_result',{p_exam:+ex,p_student:st,p_total:n});r.error?toast(r.error.message,1):(toast('Note modifiée'),route())});
};

// ---------- Évaluation des membres (administrateur) + primes ----------
R.evaluations=async arg=>{
  if(need())return;if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2><p>Cette page est réservée à l’administrateur.</p></div>');
  const key=keyOf(arg),title=await spaceTitle(key);
  const[ros,evs,gr]=await Promise.all([db.rpc('efx_space_roster',{p_space:key}),q(db.from('member_evaluations').select('*').eq('space_key',key).order('id',{ascending:false})),db.rpc('efx_space_grades',{p_space:key})]);
  const roster=ros.data||[],gmap=new Map();(gr.data||[]).forEach(g=>{if(!gmap.has(g.student_id))gmap.set(g.student_id,[]);gmap.get(g.student_id).push(g)});
  const recap=id=>{const l=gmap.get(id)||[];return l.length?l.map(g=>esc(g.exam_title)+' : <b>'+num(g.total)+'</b>/20'+(g.is_makeup?' (rattr.)':'')+(g.is_auto?' (abs.)':'')).join('<br>')+'<br><b class="ok">Moyenne : '+num(l.reduce((s,g)=>s+(+g.total),0)/l.length)+' / 20</b>':'<span class="small">aucune épreuve</span>'};
  set(`<h2>Évaluation des membres · ${esc(title)}</h2>${bar(key,'v')}<p class="small">Évaluations privées /20. Une prime n’est possible que si la moyenne est supérieure ou égale à 18/20 (enseignant : montant en FCFA ajouté au salaire ; élève/étudiant : % de réduction).</p><div class="tw"><table><tr><th>Matricule</th><th>Nom</th><th>E-mail</th><th>Rôle</th><th>Moyenne</th><th>Notes aux épreuves</th><th>Évaluer</th><th>Prime</th></tr>${roster.map(r=>{const l=evs.filter(x=>x.member_id===r.user_id),av=l.length?l.reduce((s,x)=>s+(+x.score),0)/l.length:null,okp=av!==null&&av>=18;return `<tr><td>${esc(r.matricule||'—')}</td><td>${esc(r.full_name||'')}</td><td>${esc(r.email||'')}</td><td>${r.role==='enseignant'?'enseignant':'élève/étudiant'}</td><td>${av===null?'—':`<b class="${okp?'ok':''}">${num(av)}</b> (${l.length})`}</td><td>${r.role==='enseignant'?'<span class="small">—</span>':recap(r.user_id)}</td><td><form class="row" data-ev="${r.user_id}" style="margin:0;flex-wrap:nowrap"><input name="s" type="number" min="0" max="20" step="0.25" required placeholder="/20" style="min-width:5rem"><input name="c" placeholder="Commentaire"><button class="btn sm">OK</button></form></td><td>${okp?`<form class="row" data-pz="${r.user_id}" style="margin:0;flex-wrap:nowrap"><input name="v" type="number" min="1" step="1" required placeholder="${r.role==='enseignant'?'FCFA':'%'}" style="min-width:5rem"><input name="r" placeholder="Motif"><button class="btn sm">Attribuer</button></form>`:'<span class="small">moyenne &lt; 18</span>'}</td></tr>`}).join('')||'<tr><td colspan="8">Aucun membre.</td></tr>'}</table></div>`);
  $('#app').querySelectorAll('[data-ev]').forEach(f=>f.onsubmit=async ev=>{ev.preventDefault();const r=await db.from('member_evaluations').insert({space_key:key,member_id:f.dataset.ev,score:+f.s.value,comment:f.c.value.trim()||null});r.error?toast(r.error.message,1):(toast('Évaluation enregistrée'),route())});
  $('#app').querySelectorAll('[data-pz]').forEach(f=>f.onsubmit=async ev=>{ev.preventDefault();const r=await db.rpc('efx_award_prize',{p_member:f.dataset.pz,p_space:key,p_value:+f.v.value,p_reason:f.r.value.trim()||'Prime de performance'});r.error?toast(r.error.message,1):(toast(r.data),route())});
};

// ---------- Tableau de bord : Évaluations, Paie et primes, Tarifs ----------
const adminBack='<p><a class="small" href="#/admin">← Tableau de bord</a></p>';
async function adminEvalHome(){
  const fs=await q(db.from('forms').select('id,title').eq('is_formation',true).order('title'));
  const reps=[...CLASSES.primaire,...CLASSES.lycee,'N1','N2','N3','N4','N5'];
  set(`${adminBack}<h2>Évaluations par espace</h2><h3>Formations</h3><div class="grid">${fs.map(f=>`<div class="card"><b>${esc(f.title)}</b>${bar('f:'+f.id,'')}</div>`).join('')||'<p>Aucune formation.</p>'}</div><h3 class="sep">Cours de répétition</h3><div class="grid">${reps.map(k=>`<div class="card"><b>${esc(/^N\d$/.test(k)?'Niveau '+k.slice(1):k)}</b>${bar('r:'+k,'')}</div>`).join('')}</div>`);
}
async function adminPay(){
  const month=(new Date().toISOString().slice(0,8)+'01');
  const[as,pay,bo,ps,fs]=await Promise.all([q(db.from('teacher_assignments').select('*').eq('status','accepted').order('id',{ascending:false})),q(db.from('teacher_payroll').select('*').order('period',{ascending:false}).limit(200)),q(db.from('teacher_bonuses').select('*').order('id',{ascending:false}).limit(100)),q(db.from('profiles').select('id,full_name,matricule')),q(db.from('forms').select('id,title,payment_amount'))]);
  const pm=new Map(ps.map(p=>[p.id,p])),fm=new Map(fs.map(f=>[f.id,f])),nm=id=>{const p=pm.get(id);return (p?.full_name||id)+(p?.matricule?' · '+p.matricule:'')};
  const lab=a=>a.assignment_type==='formation'?(fm.get(a.form_id)?.title||'Formation'):'Répétition · '+(a.class_key||('Niveau '+a.level_key));
  const tot=new Map();pay.filter(x=>x.status!=='paid').forEach(x=>tot.set(x.teacher_id,(tot.get(x.teacher_id)||0)+(+x.amount)));bo.filter(x=>x.status!=='paid').forEach(x=>tot.set(x.user_id,(tot.get(x.user_id)||0)+(+x.amount)));
  set(`${adminBack}<h2>Paie et primes des enseignants</h2><p class="small">Gain mensuel = taux × montant de la formation/du cours, à partir du premier téléversement de l’enseignant et tant qu’il est affecté. Seul l’administrateur valide les paiements et les primes (les primes s’attribuent depuis « Évaluation des membres », moyenne ≥ 18/20).</p>
  <h3>Taux par affectation</h3><div class="tw"><table><tr><th>Enseignant</th><th>Affectation</th><th>Taux %</th><th>Montant de base (FCFA)</th><th>Fin d’affectation</th><th></th></tr>${as.map(a=>`<tr><td>${esc(nm(a.teacher_id))}</td><td>${esc(lab(a))}</td><td><input type="number" min="0" max="100" step="0.5" data-f="rate_pct" value="${a.rate_pct||0}" style="min-width:5rem"></td><td><input type="number" min="0" step="100" data-f="base_amount" value="${a.base_amount??(fm.get(a.form_id)?.payment_amount||'')}" style="min-width:7rem"></td><td><input type="date" data-f="ended_at" value="${a.ended_at?String(a.ended_at).slice(0,10):''}"></td><td><button class="btn sm" data-sa="${a.id}">Enregistrer</button></td></tr>`).join('')||'<tr><td colspan="6">Aucune affectation active.</td></tr>'}</table></div>
  <h3 class="sep">Gains mensuels</h3><form id="pay-gen" class="row"><input type="month" name="m" value="${month.slice(0,7)}" required><button class="btn">Générer les gains du mois</button></form>
  <div class="tw"><table><tr><th>Mois</th><th>Enseignant</th><th>Montant</th><th>État</th><th></th></tr>${pay.map(x=>`<tr><td>${new Date(x.period).toLocaleDateString(LOC,{month:'long',year:'numeric'})}</td><td>${esc(nm(x.teacher_id))}</td><td>${fmt(x.amount)}</td><td>${x.status==='paid'?'payé le '+dt(x.paid_at):'à payer'}</td><td>${x.status==='paid'?'':`<button class="btn sm" data-pp="${x.id}">Valider le paiement</button>`}</td></tr>`).join('')||'<tr><td colspan="5">Aucun gain généré.</td></tr>'}</table></div>
  <h3 class="sep">Primes (ajoutées au salaire)</h3><div class="tw"><table><tr><th>Date</th><th>Enseignant</th><th>Motif</th><th>Moyenne</th><th>Montant</th><th>État</th><th></th></tr>${bo.map(x=>`<tr><td>${dt(x.created_at)}</td><td>${esc(nm(x.user_id))}</td><td>${esc(x.reason||'')}</td><td>${x.avg_score==null?'':num(x.avg_score)}</td><td>${fmt(x.amount)}</td><td>${x.status==='paid'?'payée':'validée'}</td><td>${x.status==='paid'?'':`<button class="btn sm" data-pb="${x.id}">Valider le paiement</button>`}</td></tr>`).join('')||'<tr><td colspan="7">Aucune prime.</td></tr>'}</table></div>
  <h3 class="sep">Reste à payer par enseignant</h3><div class="tw"><table><tr><th>Enseignant</th><th>Total dû</th></tr>${[...tot.entries()].map(([k,v])=>`<tr><td>${esc(nm(k))}</td><td><b>${fmt(v)}</b></td></tr>`).join('')||'<tr><td colspan="2">Rien à payer.</td></tr>'}</table></div>`);
  $('#app').querySelectorAll('[data-sa]').forEach(b=>b.onclick=async()=>{const tr=b.closest('tr'),g=n=>tr.querySelector(`[data-f=${n}]`).value;const r=await db.from('teacher_assignments').update({rate_pct:+g('rate_pct')||0,base_amount:g('base_amount')===''?null:+g('base_amount'),ended_at:g('ended_at')?new Date(g('ended_at')).toISOString():null}).eq('id',+b.dataset.sa);r.error?toast(r.error.message,1):toast('Taux enregistré')});
  $('#pay-gen').onsubmit=async ev=>{ev.preventDefault();const r=await db.rpc('efx_generate_payroll',{p_month:ev.target.m.value+'-01'});r.error?toast(r.error.message,1):(toast(r.data+' gain(s) généré(s)'),route())};
  $('#app').querySelectorAll('[data-pp]').forEach(b=>b.onclick=async()=>{if(!confirm('Confirmer le paiement ?'))return;const r=await db.rpc('efx_pay_teacher',{p_payroll:+b.dataset.pp});r.error?toast(r.error.message,1):(toast('Paiement validé'),route())});
  $('#app').querySelectorAll('[data-pb]').forEach(b=>b.onclick=async()=>{if(!confirm('Confirmer le paiement de la prime ?'))return;const r=await db.rpc('efx_pay_bonus',{p_bonus:+b.dataset.pb});r.error?toast(r.error.message,1):(toast('Prime payée'),route())});
}
const AUD={etudiant:'Étudiants',eleve:'Élèves',enseignant:'Enseignants',etablissement:'Établissements'};
async function adminPlans(){
  const rows=await q(db.from('plan_prices').select('*').order('sort')),crit=await q(db.from('plan_criteria').select('*'));
  if(!rows.length)return set(`${adminBack}<div class="card"><h2>Tarifs d’abonnement</h2><p>Exécutez d’abord le fichier <b>efx_v4_migration.sql</b> dans Supabase (SQL Editor), puis rechargez cette page.</p></div>`);
  const cm=new Map(crit.map(c=>[c.audience,c.body]));
  set(`${adminBack}<h2>Tarifs d’abonnement</h2><p class="small">Les prix modifiés s’appliquent immédiatement aux nouveaux paiements. Les critères s’affichent sur la page Abonnement.</p>${Object.keys(AUD).map(a=>`<div class="card"><h3>${AUD[a]}</h3><div class="tw"><table><tr><th>Formule</th><th>Durée</th><th>Libellé</th><th>Prix (FCFA)</th></tr>${rows.filter(r=>r.audience===a).map(r=>`<tr><td>${esc(r.id)}</td><td>${r.months} mois</td><td><input data-pl="${r.id}" data-k="label" value="${esc(r.label)}"></td><td><input data-pl="${r.id}" data-k="price" type="number" min="0" step="100" value="${r.price}"></td></tr>`).join('')}</table></div>${a==='enseignant'||a==='etablissement'?`<label>Critères d’abonnement<textarea data-cr="${a}" rows="3">${esc(cm.get(a)||'')}</textarea></label>`:''}</div>`).join('')}<button class="btn" id="pl-save">Enregistrer les tarifs et critères</button>`);
  $('#pl-save').onclick=async()=>{
    const upd=rows.map(r=>({...r,label:$(`[data-pl="${r.id}"][data-k=label]`).value.trim()||r.label,price:Math.max(0,+$(`[data-pl="${r.id}"][data-k=price]`).value||0)}));
    const a=await db.from('plan_prices').upsert(upd);if(a.error)return toast(a.error.message,1);
    const cr=[...document.querySelectorAll('[data-cr]')].map(t=>({audience:t.dataset.cr,body:t.value.trim()}));
    if(cr.length){const b=await db.from('plan_criteria').upsert(cr);if(b.error)return toast(b.error.message,1)}
    await loadPlans();toast('Tarifs enregistrés');
  };
}

// ---------- Espaces de répétition (tableau de bord) ----------
const repKeys=()=>[...CLASSES.primaire.map(k=>['Primaire',k]),...CLASSES.lycee.map(k=>['Lycée',k]),...[1,2,3,4,5].map(n=>['Supérieur','N'+n])];
const repName=k=>/^N\d$/.test(k)?'Niveau '+k.slice(1):k;
const inSpace=(c,k)=>String(c.classe||'').split(',').map(x=>x.trim()).includes(k);
async function adminSpaces(){
  const[cs,ex]=await Promise.all([q(db.from('contents').select('id,classe').eq('section','repetition')),q(db.from('exams').select('id,space_key').like('space_key','r:%'))]);
  const ros=await Promise.all(repKeys().map(([,k])=>db.rpc('efx_space_roster',{p_space:'r:'+k})));
  const grp={};
  repKeys().forEach(([g,k],i)=>{const r=ros[i].data||[];(grp[g]=grp[g]||[]).push(`<a class="card" style="text-decoration:none;color:inherit" href="${link('espace-rep',k)}"><h3>${esc(repName(k))}</h3><p class="small">${r.filter(x=>x.role==='eleve').length} élève(s)/étudiant(s) · ${r.filter(x=>x.role==='enseignant').length} enseignant(s)<br>${cs.filter(c=>inSpace(c,k)).length} contenu(s) · ${ex.filter(e=>e.space_key==='r:'+k).length} épreuve(s)</p></a>`)});
  set(`${adminBack}<h2>Espaces des cours de répétition</h2><p class="small">Un espace par niveau et par classe : membres, enseignants, contenus, épreuves et notes.</p>${Object.entries(grp).map(([g,v])=>`<h3 class="sep">${g}</h3><div class="grid">${v.join('')}</div>`).join('')}`);
}
R['espace-rep']=async arg=>{
  if(need())return;if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2></div>');
  const k=keyOf(arg),key='r:'+k;
  const[ros,cs,ex,ts]=await Promise.all([db.rpc('efx_space_roster',{p_space:key}),q(db.from('contents').select('*').eq('section','repetition').order('created_at',{ascending:false})),q(db.from('exams').select('*').eq('space_key',key).order('closes_at',{ascending:false})),q(db.rpc('list_teachers'))]);
  const roster=ros.data||[],mine=cs.filter(c=>inSpace(c,k));_c=mine;
  const t=(r,role)=>`<div class="tw"><table><tr><th>Matricule</th><th>Nom</th><th>E-mail</th></tr>${roster.filter(x=>x.role===role).map(x=>`<tr><td>${esc(x.matricule||'—')}</td><td>${esc(x.full_name||'')}</td><td>${esc(x.email||'')}</td></tr>`).join('')||'<tr><td colspan="3">Aucun.</td></tr>'}</table></div>`;
  set(`<p><a class="small" href="#/admin/espaces">← Espaces de répétition</a></p><h2>Espace · ${esc(repName(k))}</h2>${bar(key,'')}
  <h3>Enseignants</h3>${t(roster,'enseignant')}
  <form id="sp-as" class="card row" style="align-items:end"><label>Affecter un enseignant<select name="t" required><option value="">Choisir</option>${(ts||[]).map(x=>`<option value="${x.id||x.user_id}">${esc(x.full_name||x.id||x.user_id)}</option>`).join('')}</select></label><label>Taux %<input name="r" type="number" min="0" max="100" step="0.5" value="0"></label><button class="btn">Proposer l’affectation</button></form>
  <h3>Élèves / étudiants (${roster.filter(x=>x.role==='eleve').length})</h3>${t(roster,'eleve')}
  <h3>Contenus (${mine.length})</h3><div class="tw"><table><tr><th>Titre</th><th>Type</th><th>Matière</th><th>Date</th><th></th></tr>${mine.map(c=>`<tr><td>${esc(c.title)}</td><td>${esc(c.kind||'')}</td><td>${esc(c.matiere||'')}</td><td>${dt(c.created_at)}</td><td><button class="btn sm" onclick="openFile(${c.id})">Ouvrir</button> <button class="btn sm danger" data-dc="${c.id}">Supprimer</button></td></tr>`).join('')||'<tr><td colspan="5">Aucun contenu.</td></tr>'}</table></div>
  <h3>Épreuves (${ex.length})</h3><div class="tw"><table><tr><th>Intitulé</th><th>Période</th><th></th></tr>${ex.map(e=>`<tr><td>${esc(e.title)}</td><td>${fdt(e.opens_at)} → ${fdt(e.closes_at)}</td><td><a class="btn sm" href="#/epreuve/${e.id}">Ouvrir</a></td></tr>`).join('')||'<tr><td colspan="3">Aucune épreuve.</td></tr>'}</table></div>`);
  $('#sp-as').onsubmit=async ev=>{ev.preventDefault();const f=ev.target;const r=await db.from('teacher_assignments').insert({teacher_id:f.t.value,assignment_type:'repetition',class_key:/^N\d$/.test(k)?null:k,level_key:/^N\d$/.test(k)?k.slice(1):null,requested_by:user.id,status:'proposed',...(+f.r.value>0?{rate_pct:+f.r.value}:{})});r.error?toast(r.error.message,1):(toast('Affectation proposée : l’enseignant doit l’accepter'),route())};
  $('#app').querySelectorAll('[data-dc]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer ce contenu ?'))return;const r=await db.from('contents').delete().eq('id',+b.dataset.dc);r.error?toast(r.error.message,1):(toast('Contenu supprimé'),route())});
};
const _AD=R.admin;
R.admin=async tab=>{
  if(['tarifs-ab','paie','evaluer','espaces'].includes(tab)){
    if(need())return;if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2></div>');
    return tab==='espaces'?adminSpaces():tab==='paie'?adminPay():tab==='evaluer'?adminEvalHome():adminPlans();
  }
  return _AD(tab);
};

// ---------- Accueil : avis et commentaires au-dessus du pied de page ----------
const _AC=R.accueil;
R.accueil=async()=>{
  await _AC();
  if(!db||!$('#ann'))return;
  const rv=await q(db.from('site_reviews').select('display_name,rating,comment,created_at').eq('approved',true).order('created_at',{ascending:false}).limit(6));
  if(!$('#ann'))return;
  $('#app').insertAdjacentHTML('beforeend',`<h2 class="sep">Avis et commentaires</h2><div class="grid">${rv.map(r=>`<article class="card"><div style="color:#d49a00">${'★'.repeat(Math.max(0,Math.min(5,+r.rating||0)))}${'☆'.repeat(5-Math.max(0,Math.min(5,+r.rating||0)))}</div><b>${esc(r.display_name||'Visiteur')}</b><p>${esc(r.comment||'')}</p><span class="small">${r.created_at?dt(r.created_at):''}</span></article>`).join('')||'<p class="small">Aucun avis pour le moment.</p>'}</div><p><a class="btn alt sm" href="#/apropos">Donner mon avis</a></p>`);
};

// ---------- À propos + cahier des charges ----------
const FEATURES=[
 ['Profils','Étudiant, élève, enseignant, établissement : choix du profil à l’entrée, formulaire d’inscription propre à chaque profil, contenu adapté au profil connecté.'],
 ['Visiteurs','Un visiteur sans compte n’accède à aucun contenu : il doit s’inscrire ou se connecter.'],
 ['Abonnements','Formules mensuelle, trimestrielle, semestrielle et annuelle par profil, prix et critères modifiables par l’administrateur. Agenda, formations, cours de répétition, live, groupes et fonctions d’ajout exigent un abonnement actif.'],
 ['Cours et culture','Cours PDF, audios, vidéos et images par année académique, niveau, filière et semestre ; page Culture (livres, romans, vidéos éducatives, épreuves) ; recherche dans tout le site.'],
 ['Formations et cours de répétition','Inscription par formulaire avec paiement, contenus réservés aux membres, étapes, certificats et attestations.'],
 ['Enseignants','Inscription complète (état civil, qualifications, matières, contacts), candidature à une formation/un cours ou affectation par l’administrateur avec acceptation/refus, validation dans l’inbox. L’administrateur est enseignant par défaut partout.'],
 ['Évaluations en ligne','Épreuve (PDF ou image) avec durée, barème sur 20 et question bonus (2 points maximum), réponses pendant la période fixée, correction par question, note /20 automatique, PDF des notes par matricule, épreuve corrigée envoyée aux élèves, page Notes par espace.'],
 ['Rattrapage','48 h pour demander un rattrapage après une épreuve manquée (sans question bonus) ; sans évaluation après 48 h, 2/20 automatique, modifiable par l’administrateur seul. Évaluation au moins une fois toutes les 2 semaines par enseignant.'],
 ['Matricule','AAEFXSP + 5 chiffres (exemple 26EFXSP68970), généré à la validation de l’inscription ou de l’affectation, unique, personnel et identique dans tous les espaces ; reporté sur les attestations et certificats.'],
 ['Rémunération','Taux fixé à l’affectation, gain mensuel calculé dès le premier téléversement et tant que l’enseignant est affecté, primes (moyenne des évaluations ≥ 18/20) ajoutées au salaire ; paiements et primes validés par l’administrateur seul ; consultation dans Mon compte.'],
 ['Groupes et messagerie','Groupes d’enseignants et d’élèves par niveau/classe, par catégorie (formations, répétition) et généraux, avec discussions et lives ; pas de message direct entre enseignant et élève hors administrateur.'],
 ['Établissements','Enregistrement par un gestionnaire inscrit, activités ajoutées/supprimées par le gestionnaire (suppression possible par l’administrateur), abonnement des utilisateurs à un établissement, recrutements pour les activités.'],
 ['Agenda','Planning, tâches et suivi ; le scan d’emploi du temps ne retient que les créneaux occupés (2 à 3 intervalles) par jour.'],
 ['Médias et profil','Lecteur intégré (image, vidéo, audio) pour tout média du site et du carrousel ; photo de profil agrandissable et rognable.'],
 ['Interface','Affichage adapté à la taille de l’écran, mode clair/sombre, français/anglais, boutons animés, application installable.']
];
const _AP=R.apropos;
R.apropos=async()=>{
  await _AP();
  if(!$('#app h2'))return;
  $('#app').insertAdjacentHTML('beforeend',`<div class="card"><h3>Fonctionnalités actuelles</h3><ul>${FEATURES.map(f=>`<li><b>${f[0]}</b> : ${f[1]}</li>`).join('')}</ul></div>`);
};
R.cahier=()=>set(`<h2>Cahier des charges · EFX STUDYPLACE</h2><p class="small">Version ${esc($('#app-version')?.textContent.replace('Version','').trim()||'')} · mis à jour avec les fonctionnalités en vigueur.</p>
<div class="card"><h3>1. Objet</h3><p>Plateforme numérique de révision, d’études, de formation et de remise à niveau pour élèves, étudiants, enseignants et établissements, accessible sur téléphone, tablette et ordinateur (affichage adapté à la taille de l’écran, installable comme application).</p></div>
<div class="card"><h3>2. Acteurs et accès</h3><ul><li><b>Administrateur</b> : seul à gérer tarifs, validations, affectations, primes et paiements ; enseignant par défaut dans toutes les formations et tous les cours de répétition.</li><li><b>Étudiant / élève / enseignant / gestionnaire d’établissement</b> : inscription par formulaire dédié, contenu présenté selon le profil.</li><li><b>Visiteur</b> : aucun contenu sans inscription ou connexion.</li></ul></div>
<div class="card"><h3>3. Abonnements et paiements</h3><ul><li>Formules mensuelle, trimestrielle, semestrielle, annuelle pour chaque profil ; prix et critères (enseignants, établissements) modifiables depuis le tableau de bord.</li><li>Paiement MTN Mobile Money / Orange Money, validé par l’administrateur ; factures PDF.</li><li>Agenda, formations, cours de répétition, live, groupes et fonctions d’ajout : abonnement actif obligatoire.</li></ul></div>
<div class="card"><h3>4. Contenus et services</h3><ul><li>Cours PDF/audio/vidéo/image classés par année, niveau, filière, semestre ; Culture ; Projets ; Produits et services avec commande ; recherche globale ; assistant EFX.</li><li>Lecteur multimédia propre au site pour toute image, vidéo ou audio ; carrousel et annonces gérés par l’administrateur ; avis affichés sur l’accueil.</li><li>Photo de profil : affichage agrandi et rognage.</li></ul></div>
<div class="card"><h3>5. Formations, cours de répétition et enseignants</h3><ul><li>Inscription avec formulaire et paiement ; contenus réservés aux membres ; étapes, certificats, attestations.</li><li>Enseignant : fiche complète (état civil, qualifications, contacts, matières) ; candidature validée par l’administrateur ou affectation acceptée/refusée par l’enseignant ; droits d’enseignement limités à l’espace attribué.</li><li>Groupes de discussion et lives : par niveau/classe, par catégorie (formations, répétition), généraux ; mêmes rubriques pour les élèves/étudiants ; pas de message direct enseignant–élève (hors administrateur).</li></ul></div>
<div class="card"><h3>6. Évaluations et notes</h3><ul><li>Deux rubriques « Évaluation » par espace : évaluation des membres (administrateur seul, /20, moyenne) et épreuves (tous les membres).</li><li>Épreuve : fichier PDF/image, durée, barème des questions (total 20), question bonus ≤ 2 points, réponses uniquement pendant la période, correction question par question, note /20 automatique, PDF des notes identifié par matricule, épreuve corrigée envoyée, page Notes.</li><li>Rattrapage : demande dans les 48 h ; sans bonus ; 2/20 automatique sans évaluation après 48 h (modifiable par l’administrateur seul) ; PDF régénéré avec les notes de rattrapage.</li><li>Obligation d’évaluer au moins une fois toutes les 2 semaines.</li></ul></div>
<div class="card"><h3>7. Matricule</h3><p>Format AAEFXSP + 5 chiffres (ex. 26EFXSP68970), généré à la validation de l’inscription ou de l’affectation, unique et personnel, conservé dans tous les espaces, inscrit sur les fiches d’inscription, attestations et certificats, et listé avec nom et e-mail dans la page d’évaluation de l’administrateur.</p></div>
<div class="card"><h3>8. Rémunération des enseignants</h3><ul><li>Taux défini par l’administrateur à l’affectation, appliqué au montant de la formation/du cours ; gain mensuel dès le premier téléversement et uniquement pendant l’affectation.</li><li>Primes possibles si la moyenne des évaluations ≥ 18/20, ajoutées au salaire.</li><li>Page de gestion des primes et paiements (administrateur) ; consultation par l’enseignant dans Mon compte.</li></ul></div>
<div class="card"><h3>9. Établissements</h3><ul><li>Enregistrement avec les coordonnées du gestionnaire, préalablement inscrit ; activités ajoutées ou supprimées par le gestionnaire, suppression possible par l’administrateur.</li><li>Abonnement des utilisateurs à un établissement, participation aux événements et recrutements pour les activités.</li></ul></div>
<div class="card"><h3>10. Agenda</h3><p>Planning, tâches et suivi ; scan de l’emploi du temps limité aux créneaux horaires occupés (2 à 3 intervalles) par jour.</p></div>
<div class="card"><h3>11. Contraintes techniques</h3><p>Application web en une page (HTML, CSS, JavaScript), base de données et stockage Supabase, PDF générés dans le navigateur, mode clair/sombre, français/anglais, accessibilité clavier, données personnelles soumises à la politique de confidentialité.</p></div>`);

// ---------- Agenda : scan limité aux créneaux occupés ----------
const _PST=parseScheduleText;
parseScheduleText=function(t){
  const rows=_PST(t),freq=new Map();
  rows.forEach(r=>{const k=r.start+'-'+r.end;freq.set(k,(freq.get(k)||0)+1)});
  const keep=[...freq.entries()].sort((a,b)=>b[1]-a[1]||a[0].localeCompare(b[0])).slice(0,3).map(x=>x[0]),seen=new Set();
  return rows.filter(r=>{const k=r.start+'-'+r.end,s=r.day+'|'+k;if(!keep.includes(k)||seen.has(s))return false;seen.add(s);return true}).map(r=>({...r,label:'Occupé'}));
};


// ---------- Pages d'espace (structure en tuiles) ----------

const SVGI={info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',file:'<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',video:'<rect x="2" y="6" width="14" height="12" rx="2"/><path d="m22 8-6 4 6 4z"/>',image:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/>',audio:'<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',users:'<circle cx="9" cy="8" r="4"/><path d="M2 21a7 7 0 0 1 14 0"/><circle cx="18" cy="9" r="3"/><path d="M22 20a5 5 0 0 0-5-5"/>',msg:'<path d="M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-5.4A8 8 0 1 1 21 12z"/>',radio:'<circle cx="12" cy="12" r="2"/><path d="M16.2 7.8a6 6 0 0 1 0 8.4M7.8 16.2a6 6 0 0 1 0-8.4M19 5a10 10 0 0 1 0 14M5 19A10 10 0 0 1 5 5"/>',clip:'<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M8 12h8M8 16h5"/>',pen:'<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',chart:'<path d="M3 3v18h18"/><path d="m7 14 4-4 3 3 5-6"/>',star:'<path d="m12 2 3 7 7 .6-5.3 4.6 1.7 7.3L12 17.8 5.6 21.5l1.7-7.3L2 9.6 9 9z"/>'};
const ico=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${SVGI[n]||''}</svg>`;
const KINDS={pdf:['pdf','word','excel','powerpoint','autre'],video:['video'],image:['image'],audio:['audio']};
const vurl=new Map();
async function voiceUrl(path){if(vurl.has(path))return vurl.get(path);const r=await db.storage.from('group-media').createSignedUrl(path,3600),u=r.data?.signedUrl||'';if(u)vurl.set(path,u);return u}
let REC=null;
async function voiceToggle(btn,upload){
  if(REC&&REC.state==='recording'){REC.stop();return}
  if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder)return toast('Enregistrement vocal non pris en charge par ce navigateur',1);
  try{
    const st=await navigator.mediaDevices.getUserMedia({audio:true}),ch=[];REC=new MediaRecorder(st);
    REC.ondataavailable=e=>{if(e.data.size)ch.push(e.data)};
    REC.onstop=async()=>{st.getTracks().forEach(t=>t.stop());btn.textContent='🎙️ Vocal';btn.classList.remove('danger');const b=new Blob(ch,{type:REC.mimeType||'audio/webm'});if(b.size>15*1024*1024)return toast('Vocal trop long',1);try{await upload(b)}catch(x){toast(x.message||'Envoi impossible',1)}};
    REC.start();btn.textContent='⏹ Envoyer';btn.classList.add('danger');
  }catch(e){toast('Micro inaccessible : autorisez-le dans le navigateur',1)}
}
async function spaceContents(key,role){
  const k=key[0],v=key.slice(2);
  if(k==='f')return q(db.from('contents').select('*').eq('form_id',+v).order('created_at',{ascending:false}));
  const all=await q(db.from('contents').select('*').eq('section','repetition').order('created_at',{ascending:false}));
  return all.filter(c=>inSpace(c,v)||(!admin&&!String(c.classe||'').trim()));
}
async function chatTab(key,head){
  const mm=new Map(((await db.rpc('efx_space_members',{p_space:key})).data||[]).map(m=>[m.user_id,m]));
  set(head+`<div id="sp-log" class="efx-group-chat"></div><form id="sp-send" class="efx-group-composer"><input name="b" maxlength="1000" placeholder="Votre message…" autocomplete="off"><button class="btn">Envoyer</button><button class="btn alt" type="button" id="sp-rec">🎙️ Vocal</button></form><p class="small">Discussion commune de l’espace : tous ses membres (enseignants, élèves/étudiants, administrateur) peuvent écrire et envoyer des vocaux.</p>`);
  clearInterval(window.__spT);
  const draw=async()=>{
    const box=$('#sp-log');if(!box){clearInterval(window.__spT);return}
    const ms=(await q(db.from('space_messages').select('*').eq('space_key',key).order('id',{ascending:false}).limit(100))).reverse(),last=String(ms.length?ms[ms.length-1].id:0);
    if(box.dataset.last===last)return;
    const html=await Promise.all(ms.map(async m=>{const p=mm.get(m.sender),mine=m.sender===user.id,u=avUrl(p?.avatar_path);let body=esc(m.body||'');if(m.message_type==='voice'){const url=await voiceUrl(m.media_path);body=url?`<audio controls preload="none" src="${esc(url)}"></audio>`:'<em>Vocal indisponible</em>'}return `<div class="efx-group-message ${mine?'mine':''}"><span class="efx-group-avatar">${u?`<img src="${esc(u)}" alt="">`:'👤'}</span><div class="efx-group-bubble"><b class="small">${mine?'Moi':esc(p?.full_name||'Membre')}</b> <span class="tag">${esc(p?.role||'')}</span> <span class="small">${fdt(m.created_at)}</span><div>${body}</div></div></div>`}));
    box.innerHTML=html.join('')||'<p class="small">Aucun message. Écrivez le premier !</p>';box.dataset.last=last;box.scrollTop=box.scrollHeight;
  };
  await draw();
  window.__spT=setInterval(()=>{if(document.hidden)return;draw()},6000);
  $('#sp-send').onsubmit=async ev=>{ev.preventDefault();const b=ev.target.b.value.trim();if(!b)return;ev.target.b.value='';const r=await db.from('space_messages').insert({space_key:key,body:b,message_type:'text'});r.error?toast(r.error.message,1):draw()};
  $('#sp-rec').onclick=()=>voiceToggle($('#sp-rec'),async blob=>{const p=`spaces/${safeName(key)}/${user.id}/${Date.now()}.webm`,u=await db.storage.from('group-media').upload(p,blob,{contentType:blob.type});if(u.error)throw u.error;const r=await db.from('space_messages').insert({space_key:key,message_type:'voice',media_path:p,mime_type:blob.type});if(r.error)throw r.error;draw()});
}
R.espace=async arg=>{
  if(need()||needSub('Espace'))return;
  const[key,tab]=keyOf(arg).split('|'),k=(key||'')[0],v=(key||'').slice(2);
  if(!['f','r'].includes(k)||!v)return set(denied);
  const role=await spaceRole(key);
  if(!role)return set(`<div class="card narrow"><h2>Espace réservé</h2><p>Le contenu de cet espace est réservé à ses membres.</p><a class="btn" href="${k==='f'?'#/candidature/f'+v:'#/candidature/repetition'}">S’inscrire</a></div>`);
  const title=(await spaceTitle(key)).replace(/^Cours de répétition · /,''),kind=k==='f'?'Formation':'Cours de répétition',T=encodeURIComponent;
  const home=`<p><a class="small" href="#/espace/${T(key)}">← Page : ${kind} — ${esc(title)}</a></p>`;
  const tile=(id,lab,ic,href)=>`<a class="tile" href="${href||'#/espace/'+T(key+'|'+id)}">${ico(ic)}<span>${lab}</span></a>`;
  if(!tab){
    return set(`<section class="spcard"><h2>Page : ${kind} — ${esc(title)}</h2><div class="tiles">${tile('presentation','Présentation','info')}${tile('pdf','Cours PDF','file')}${tile('video','Vidéos','video')}${tile('image','Images','image')}${tile('audio','Audios','audio')}${tile('membres','Membres','users')}${tile('discussion','Discussion','msg')}${tile('live','LIVE','radio')}${tile('formulaires','Formulaires','clip')}${tile('','Évaluation','pen',link('epreuves',key))}${tile('','Notes','chart',link('notes',key))}${admin?tile('','Évaluation des membres','star',link('evaluations',key)):''}</div></section>`);
  }
  const LAB={presentation:'Présentation',pdf:'Cours PDF et documents',video:'Vidéos',image:'Images',audio:'Audios',membres:'Membres',discussion:'Discussion',live:'LIVE',formulaires:'Formulaires'};
  const head=`${home}<h2>${LAB[tab]||tab}</h2>`;
  if(KINDS[tab]){
    const list=(await spaceContents(key,role)).filter(c=>KINDS[tab].includes(c.kind)&&(role==='teacher'||c.is_published!==false));_c=list;
    return set(`${head}${role==='teacher'?`<p><a class="btn sm alt" href="${admin?'#/admin/contenus':'#/enseignant'}">➕ Ajouter un contenu</a></p>`:''}<div class="grid">${list.map(contentCard).join('')||'<p>Aucun contenu pour le moment.</p>'}</div>`);
  }
  if(tab==='membres'){
    const ms=(await db.rpc('efx_space_members',{p_space:key})).data||[];
    return set(`${head}<div class="grid">${ms.map(m=>{const u=avUrl(m.avatar_path);return `<div class="card" style="display:flex;gap:.7rem;align-items:center"><span class="efx-group-avatar">${u?`<img src="${esc(u)}" alt="">`:'👤'}</span><div><b>${esc(m.full_name||'Membre')}</b><br><span class="tag">${esc(m.role)}</span></div></div>`}).join('')||'<p>Aucun membre.</p>'}</div>`);
  }
  if(tab==='discussion')return chatTab(key,head);
  if(tab==='live')return set(`${head}<div class="card"><p>Les lives de cet espace se programment et se rejoignent depuis la rubrique LIVE.</p><a class="btn" href="#/live">🔴 Ouvrir LIVE</a></div>`);
  if(tab==='formulaires')return set(`${head}<div class="grid"><div class="card"><h3>Inscription</h3><a class="btn sm" href="${k==='f'?'#/candidature/f'+v:'#/candidature/repetition'}">Ouvrir le formulaire</a></div><div class="card"><h3>Formulaires d’évaluation</h3><p class="small">Réponses aux épreuves de l’espace.</p><a class="btn sm" href="${link('epreuves',key)}">Ouvrir</a></div></div>`);
  if(tab==='presentation'){
    let h='';
    if(k==='f'){
      const f=(await q(db.from('forms').select('*').eq('id',+v)))[0]||{},m=(await q(db.from('formation_members').select('*').eq('form_id',+v).eq('user_id',user.id)))[0],cert=(await q(db.from('certificates').select('*').eq('form_id',+v).eq('user_id',user.id)))[0];
      _fcert=cert?[cert]:[];const steps=f.steps||[],done=new Set(m?.steps_done||[]);
      h+=`<div class="card"><p>${esc(f.description||'')}</p><p class="small">${f.duration?'Durée : '+esc(f.duration)+' · ':''}${f.start_date?'du '+dt(f.start_date)+' ':''}${f.end_date?'au '+dt(f.end_date):''}</p></div>${steps.length&&m?`<h3>Mes étapes</h3><progress value="${[...done].filter(x=>x<=steps.length).length}" max="${steps.length}"></progress><div class="card">${steps.map((x,i)=>`<p>${done.has(i+1)?'✔':'☐'} ${i+1}. ${esc(x)}</p>`).join('')}</div>`:''}${cert?`<div class="card"><b>Certificat disponible</b> <button class="btn sm" onclick="certMine(${cert.id})">Télécharger le certificat</button></div>`:''}`;
    }else h+=`<div class="card"><p>Espace du cours de répétition « ${esc(title)} » : contenus, épreuves, notes et discussion réservés à ses membres.</p></div>`;
    if(role==='student'){const i=await efxInfo(key,user.id);if(i&&i.n>0)h+=`<div class="card"><b>Moyenne générale actuelle : ${num(i.avg)} / 20</b><br><span class="small">${i.n} évaluation(s) · cette moyenne sera la note finale inscrite sur votre ${k==='f'?'certificat':'attestation'}.</span></div>`}
    const ms=((await db.rpc('efx_space_members',{p_space:key})).data||[]).filter(x=>x.role==='enseignant');
    h+=`<h3>Enseignants</h3><p>${ms.map(x=>esc(x.full_name)).join(', ')||'Administrateur (enseignant par défaut)'}</p>`;
    return set(head+h);
  }
  set(denied);
};
R.formation=async id=>R.espace(encodeURIComponent('f:'+(+id)));

// ---------- Groupes et discussions : même structure + vocaux ----------
const _GR=R.groupes;
R.groupes=async a=>{
  await _GR(a);
  const t=$('#app [data-group-tab]');if(!t)return;
  t.parentElement.classList.add('tiles');
  const ic={discussion:'msg',medias:'image',membres:'users',live:'radio'};
  t.parentElement.querySelectorAll('[data-group-tab]').forEach(b=>{b.classList.add('tile');b.innerHTML=ico(ic[b.dataset.groupTab]||'info')+'<span>'+esc(b.textContent)+'</span>'});
  const h=$('#app section.card h2');if(h&&!/^Page :/.test(h.textContent))h.textContent='Page : Groupe — '+h.textContent;
};
const _DI=R.discussion;
R.discussion=async id=>{
  await _DI(id);
  const form=$('#cs'),box=$('#cm');if(!form||!box)return;
  const h=$('#app h2');if(h&&!/^Page :/.test(h.textContent))h.textContent='Page : Discussion — '+h.textContent;
  h?.insertAdjacentHTML('afterend','<div class="tiles"><a class="tile" href="#/discussion/'+(+id)+'">'+ico('msg')+'<span>Discussion</span></a><a class="tile" href="#/live">'+ico('radio')+'<span>LIVE</span></a></div>');
  form.insertAdjacentHTML('beforeend','<button class="btn alt" type="button" id="cv-rec">🎙️ Vocal</button>');
  const voiceify=async()=>{for(const p of box.querySelectorAll('.bubble p')){const m=/^\[\[voice:(.+)\]\]$/.exec(p.textContent.trim());if(!m)continue;const u=await voiceUrl(m[1]);p.innerHTML=u?`<audio controls preload="none" src="${esc(u)}"></audio>`:'<em>Vocal indisponible</em>'}};
  new MutationObserver(voiceify).observe(box,{childList:true});voiceify();
  $('#cv-rec').onclick=()=>voiceToggle($('#cv-rec'),async blob=>{const p=`chats/${+id}/${user.id}/${Date.now()}.webm`,u=await db.storage.from('group-media').upload(p,blob,{contentType:blob.type});if(u.error)throw u.error;const r=await db.rpc('send_chat_message',{p_chat:+id,p_body:`[[voice:${p}]]`});if(r.error)throw r.error;toast('Vocal envoyé')});
};
window.efxInfo=async(space,stu)=>{try{const r=await db.rpc('efx_cert_info',{p_space:space,p_student:stu});return r.data&&r.data[0]||null}catch(e){return null}};
window.efxLines=i=>i?[...(i.n>0&&i.avg!=null?['Note finale : '+Number(i.avg).toFixed(2).replace('.',',')+' / 20 (moyenne générale de '+i.n+' évaluation'+(i.n>1?'s':'')+')']:[]),...(i.matricule?['Matricule : '+i.matricule]:[])]:[];
window.efxMatLine=i=>i&&i.matricule?['Matricule : '+i.matricule]:[];


// ======================= v4.2 =======================


// ---------- Moyens de paiement ----------
const _lp0=loadPlans;
loadPlans=async function(){
  await _lp0();
  try{const r=await db.from('payment_methods').select('*').eq('is_active',true).order('sort');window.EFX_AUTOPAY=!r.error&&!!(r.data||[]).some(x=>x.id==='auto');const rows=(r.data||[]).filter(x=>x.id!=='auto');if(!r.error&&rows.length){PAYM.splice(0,PAYM.length,...rows.map(x=>({key:x.id,label:x.label,number:x.number,instructions:x.instructions})))}}catch(e){}
};
async function adminPayMethods(){
  const all=await q(db.from('payment_methods').select('*').order('sort')),rows=all.filter(x=>x.id!=='auto'),au=all.find(x=>x.id==='auto');
  set(`${adminBack}<h2>Moyens de paiement</h2><div class="card"><h3>Paiement automatique (CamPay)</h3><p class="small">Quand il est activé, les abonnements et les paniers proposent « Payer maintenant » : l’utilisateur saisit son numéro MTN ou Orange, valide sur son téléphone et le paiement est validé sans vous. N’activez-le qu’après la mise en ligne des fonctions CamPay.</p><p><b>${au&&au.is_active?'Activé':'Désactivé'}</b> <button class="btn sm" id="au-tg">${au&&au.is_active?'Désactiver':'Activer'}</button></p></div><p class="small">Ils s’affichent dans tous les paiements du site (abonnements, candidatures, paniers). Sans moyen actif, MTN Mobile Money et Orange Money restent proposés.</p>
  <form id="pm-f" class="card"><h3>Ajouter un moyen</h3><div class="fields"><label>Identifiant (sans espace)<input name="id" required pattern="[a-z0-9_-]+" placeholder="ex. mtn, orange, express-union"></label><label>Libellé<input name="label" required></label><label>Numéro / compte<input name="number" required></label><label>Ordre<input name="sort" type="number" value="0"></label></div><label>Instructions (facultatif)<input name="instructions"></label><button class="btn">Ajouter / mettre à jour</button></form>
  <div class="tw"><table><tr><th>Id</th><th>Libellé</th><th>Numéro</th><th>Actif</th><th></th></tr>${rows.map(r=>`<tr><td>${esc(r.id)}</td><td>${esc(r.label)}</td><td>${esc(r.number)}</td><td>${r.is_active?'oui':'non'}</td><td><button class="btn sm alt" data-tg="${esc(r.id)}|${!r.is_active}">${r.is_active?'Désactiver':'Activer'}</button> <button class="btn sm danger" data-rm="${esc(r.id)}">Supprimer</button></td></tr>`).join('')||'<tr><td colspan="5">Aucun moyen enregistré (MTN/Orange par défaut).</td></tr>'}</table></div>`);
  $('#au-tg').onclick=async()=>{const r=await db.from('payment_methods').upsert({id:'auto',label:'Paiement automatique',number:'campay',is_active:!(au&&au.is_active),sort:999});r.error?toast(r.error.message,1):(await loadPlans(),route())};
  $('#pm-f').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target));const r=await db.from('payment_methods').upsert({id:v.id.trim().toLowerCase(),label:v.label.trim(),number:v.number.trim(),instructions:v.instructions||null,sort:+v.sort||0,is_active:true});r.error?toast(r.error.message,1):(await loadPlans(),toast('Moyen enregistré'),route())};
  $('#app').querySelectorAll('[data-tg]').forEach(b=>b.onclick=async()=>{const[i,a]=b.dataset.tg.split('|');const r=await db.from('payment_methods').update({is_active:a==='true'}).eq('id',i);r.error?toast(r.error.message,1):(await loadPlans(),route())});
  $('#app').querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer ce moyen ?'))return;const r=await db.from('payment_methods').delete().eq('id',b.dataset.rm);r.error?toast(r.error.message,1):(await loadPlans(),route())});
}

// ---------- Discussions : rendu commun (photo, nom, date/heure, flèche, séparateur de jour, réponses, médias) ----------
const TOK=/^(?:\[\[re:(\d+)\]\])?(?:\[\[file:([^|\]]*)\|([^|\]]*)\|([^\]]*)\]\])?([\s\S]*)$/;
const parseBody=b=>{const m=TOK.exec(b||'')||[];return{re:m[1]?+m[1]:null,file:m[2]?{path:m[2],name:m[3],mime:m[4]}:null,text:m[5]||''}};
const dayLab=d=>{const x=new Date(d),t=new Date(),y=new Date(t-864e5),s=z=>z.toDateString();return s(x)===s(t)?'Aujourd’hui':s(x)===s(y)?'Hier':x.toLocaleDateString(LOC,{weekday:'long',day:'numeric',month:'long',year:'numeric'})};
async function mediaBox(f){
  const u=await voiceUrl(f.path);if(!u)return '<em>Média supprimé ou indisponible</em>';
  const e=esc(u),n=esc(f.name||'fichier'),t=f.mime||'';
  if(t.startsWith('image/'))return `<img class="cm-img" src="${e}" alt="${n}" data-open="${e}" data-n="${n}">`;
  if(t.startsWith('video/'))return `<video controls preload="metadata" src="${e}" style="max-width:100%;border-radius:10px"></video>`;
  if(t.startsWith('audio/'))return `<audio controls preload="none" src="${e}"></audio>`;
  return `<a class="btn sm alt cm-file" href="${e}" target="_blank" rel="noopener" download="${n}">📎 ${n}</a>`;
}
async function chatHtml(ms,pm){
  const byId=new Map(ms.map(m=>[+m.id,m]));let last='';const out=[];
  for(const m of ms){
    const day=new Date(m.created_at).toDateString();
    if(day!==last){out.push(`<div class="day-sep"><span>${esc(dayLab(m.created_at))}</span></div>`);last=day}
    const P=parseBody(m.body),f=m.message_type==='voice'&&m.media_path?{path:m.media_path,name:'Message vocal',mime:m.mime_type||'audio/webm'}:P.file,p=pm.get(m.sender),mine=m.sender===user.id,u=avUrl(p?.avatar_path);
    let rep='';
    if(P.re){const o=byId.get(P.re);if(o){const op=parseBody(o.body),on=pm.get(o.sender)?.full_name||'Membre';rep=`<a class="rep-pill" href="#" data-goto="${o.id}"><b>${esc(on)}</b> ${esc((op.text||(op.file?'📎 '+op.file.name:'')||(o.message_type==='voice'?'🎙️ Vocal':'')).slice(0,80))}</a>`}else rep='<span class="rep-pill">Message d’origine indisponible</span>'}
    out.push(`<div class="efx-group-message ${mine?'mine':''}" id="m${m.id}"><span class="efx-group-avatar">${u?`<img src="${esc(u)}" alt="">`:'👤'}</span><div class="efx-group-bubble cmb">${rep}<div class="cm-h"><b>${mine?'Moi':esc(p?.full_name||'Membre')}</b><span class="small">${fdt(m.created_at)}</span><button type="button" class="cm-re" data-re="${m.id}" title="Répondre" aria-label="Répondre">↩</button>${admin&&f?`<button type="button" class="cm-del" data-del="${m.id}" title="Supprimer ce média" aria-label="Supprimer ce média">🗑</button>`:''}</div>${f?await mediaBox(f):''}${P.text?`<p>${esc(P.text)}</p>`:''}</div></div>`);
  }
  return out.join('')||'<p class="small">Aucun message. Écrivez le premier !</p>';
}
// o: {log, form, input, getMsgs(), send(body), upload(file)->{path,name,mime}, del(id)}
function chatSetup(o){
  let reply=null,msgs=[],pm=new Map(),last='';
  const strip=document.createElement('div');strip.className='rep-strip';strip.hidden=true;o.form.parentNode.insertBefore(strip,o.form);
  const fi=document.createElement('input');fi.type='file';fi.hidden=true;fi.accept='image/*,video/*,audio/*,.pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.zip';
  const fb=document.createElement('button');fb.type='button';fb.className='btn alt';fb.textContent='📎 Fichier';fb.onclick=()=>fi.click();
  fi.onchange=()=>{fb.textContent=fi.files[0]?'📎 '+fi.files[0].name.slice(0,18):'📎 Fichier'};
  o.form.append(fi,fb);
  const setReply=r=>{reply=r;strip.hidden=!r;strip.innerHTML=r?`<span>↩ Réponse à <b>${esc(r.name)}</b> : ${esc(r.snip)}</span><button type="button" class="btn sm alt" id="rep-x">✕</button>`:'';$('#rep-x')?.addEventListener('click',()=>setReply(null))};
  const draw=async force=>{
    if(!document.body.contains(o.log))return false;
    const r=await o.getMsgs();msgs=r.ms;pm=r.pm;
    const sig=msgs.length+':'+(msgs.length?msgs[msgs.length-1].id:0);
    if(!force&&sig===last)return true;last=sig;
    const near=o.log.scrollTop+o.log.clientHeight>=o.log.scrollHeight-60||!o.log.dataset.init;
    o.log.innerHTML=await chatHtml(msgs,pm);if(near){o.log.scrollTop=o.log.scrollHeight;o.log.dataset.init=1}
    return true;
  };
  o.log.onclick=async e=>{
    const re=e.target.closest('[data-re]'),dl=e.target.closest('[data-del]'),go=e.target.closest('[data-goto]'),im=e.target.closest('[data-open]');
    if(im){e.preventDefault();return openMedia(im.dataset.open,'image',im.dataset.n)}
    if(go){e.preventDefault();return document.getElementById('m'+go.dataset.goto)?.scrollIntoView({behavior:'smooth',block:'center'})}
    if(re){const m=msgs.find(x=>String(x.id)===re.dataset.re);if(!m)return;const P=parseBody(m.body);setReply({id:m.id,name:pm.get(m.sender)?.full_name||'Membre',snip:(P.text||(P.file?'📎 '+P.file.name:'🎙️ Vocal')).slice(0,60)});o.input.focus();return}
    if(dl){if(!confirm('Supprimer définitivement ce média / message ?'))return;try{await o.del(+dl.dataset.del);toast('Supprimé');await draw(true)}catch(x){toast(x.message||'Suppression impossible',1)}}
  };
  o.form.onsubmit=async e=>{
    e.preventDefault();const text=o.input.value.trim(),file=fi.files[0];if(!text&&!file)return;
    try{
      let body='';if(reply)body+=`[[re:${reply.id}]]`;
      if(file){if(file.size>100*1024*1024)return toast('Fichier limité à 100 Mo',1);const f=await o.upload(file);body+=`[[file:${f.path}|${f.name.replace(/[|\]]/g,'_')}|${f.mime}]]`}
      body+=text;o.input.value='';fi.value='';fb.textContent='📎 Fichier';setReply(null);
      await o.send(body);await draw(true);
    }catch(x){toast(x.message||'Envoi impossible',1)}
  };
  return{draw,fileMeta:async(file,pathFn)=>{const p=pathFn(file),u=await db.storage.from('group-media').upload(p,file,{contentType:file.type||'application/octet-stream'});if(u.error)throw u.error;return{path:p,name:file.name,mime:file.type||'application/octet-stream'}}};
}
const fileUp=async(file,prefix)=>{const p=`${prefix}/${user.id}/${Date.now()}_${safeName(file.name)}`,u=await db.storage.from('group-media').upload(p,file,{contentType:file.type||'application/octet-stream'});if(u.error)throw u.error;return{path:p,name:file.name,mime:file.type||'application/octet-stream'}};
const profMap=async ids=>{ids=[...new Set(ids.filter(Boolean))];const ps=ids.length?await q(db.from('profiles').select('id,full_name,avatar_path').in('id',ids)):[];return new Map(ps.map(p=>[p.id,p]))};

// Discussions directes / projets (remplace l'affichage d'origine)
R.discussion=async id=>{
  if(need())return;if(!user)return loginCard('Discussion');id=+id;clearInterval(_dc);
  const c=((await db.rpc('my_chats')).data||[]).find(x=>x.id===id);
  if(!c&&!admin)return set('<div class="card narrow"><h2>Discussion</h2><p>Cette conversation n’est pas disponible.</p><a class="btn" href="#/messages">Retour à la messagerie</a></div>');
  set(`<a href="#/messages" class="small">Retour à la messagerie</a><section class="spcard"><h2>Page : Discussion — ${esc(c?.title||'Discussion')}</h2><div class="tiles"><a class="tile" href="#/discussion/${id}">${ico('msg')}<span>Discussion</span></a><a class="tile" href="#/live">${ico('radio')}<span>LIVE</span></a></div><div id="cm" class="efx-group-chat"></div><form id="cs" class="efx-group-composer"><input name="body" maxlength="900" placeholder="Votre message…" autocomplete="off"><button class="btn">Envoyer</button><button class="btn alt" type="button" id="cv-rec">🎙️ Vocal</button></form></section>`);
  const S=chatSetup({log:$('#cm'),form:$('#cs'),input:$('#cs [name=body]'),
    getMsgs:async()=>{const ms=((await db.rpc('chat_messages_view',{p_chat:id})).data||[]).slice().reverse().map(m=>({...m,id:m.id??m.message_id}));const pm=await profMap(ms.map(m=>m.sender));ms.forEach(m=>{const p=pm.get(m.sender)||{};p.full_name=p.full_name||m.full_name;pm.set(m.sender,p)});await db.rpc('mark_chat_read',{p_chat:id});return{ms,pm}},
    send:async b=>{const r=await db.rpc('send_chat_message',{p_chat:id,p_body:b});if(r.error)throw r.error},
    upload:f=>fileUp(f,'chats/'+id),
    del:async mid=>{const r=await db.rpc('efx_delete_chat_message',{p_id:mid});if(r.error)throw r.error}});
  if(_replyDraft){$('#cs [name=body]').value=_replyDraft;_replyDraft=''}
  await S.draw(true);
  _dc=setInterval(()=>{if(!location.hash.startsWith('#/discussion/'+id))clearInterval(_dc);else if(!document.hidden)S.draw()},8000);
  $('#cv-rec').onclick=()=>voiceToggle($('#cv-rec'),async blob=>{const f=await fileUp(new File([blob],'vocal.webm',{type:blob.type}),'chats/'+id);const r=await db.rpc('send_chat_message',{p_chat:id,p_body:`[[file:${f.path}|Message vocal|${f.mime}]]`});if(r.error)throw r.error;S.draw(true)});
};

// Groupes : on remplace le journal de discussion et les envois par le rendu commun
const _GR2=R.groupes;
R.groupes=async a=>{
  await _GR2(a);
  const m=/^#\/groupes\/(\d+)/.exec(location.hash);
  if(!m){return communities()}
  const gid=+m[1],log=$('#group-log'),form=$('#group-send');if(!log||!form)return;
  const input=form.body;input.removeAttribute('required');
  const S=chatSetup({log,form,input,
    getMsgs:async()=>{const ms=await q(db.from('discussion_group_messages').select('id,sender,body,created_at,message_type,media_path,mime_type').eq('group_id',gid).order('id',{ascending:true}).limit(300));const pm=await profMap(ms.map(x=>x.sender));return{ms,pm}},
    send:async b=>{const r=await db.rpc('send_efx_group_message',{p_group:gid,p_body:b});if(r.error)throw r.error},
    upload:async f=>{const meta=await fileUp(f,String(gid));const ins=await db.from('discussion_group_media').insert({group_id:gid,sender:user.id,file_name:f.name,file_path:meta.path,mime_type:meta.mime,file_size:f.size});if(ins.error)throw ins.error;return meta},
    del:async mid=>{const r=await db.rpc('efx_delete_group_message',{p_id:mid});if(r.error)throw r.error}});
  await S.draw(true);
  const iv=setInterval(()=>{if(!document.body.contains(log)){clearInterval(iv);return}if(!document.hidden)S.draw()},8000);
  // l'onglet Médias : suppression par l'administrateur
  if(admin){
    const media=await q(db.from('discussion_group_media').select('id').eq('group_id',gid).order('id',{ascending:false}).limit(80));
    $('#app').querySelectorAll('.efx-group-media').forEach((art,i)=>{const mm=media[i];if(!mm)return;const b=document.createElement('button');b.className='btn sm danger';b.textContent='🗑 Supprimer';b.onclick=async()=>{if(!confirm('Supprimer ce média ?'))return;const r=await db.rpc('efx_delete_group_media',{p_id:mm.id});r.error?toast(r.error.message,1):(toast('Média supprimé'),route())};art.appendChild(b)});
  }
  // le formulaire « Partager » de l'onglet Médias poste aussi le média dans la discussion
  const up=$('#group-upload');
  if(up)up.onsubmit=async ev=>{ev.preventDefault();const file=up.file.files[0];if(!file)return;if(file.size>100*1024*1024)return toast('Fichier limité à 100 Mo',1);try{const meta=await fileUp(file,String(gid));const ins=await db.from('discussion_group_media').insert({group_id:gid,sender:user.id,file_name:file.name,file_path:meta.path,mime_type:meta.mime,file_size:file.size});if(ins.error)throw ins.error;await db.rpc('send_efx_group_message',{p_group:gid,p_body:`[[file:${meta.path}|${file.name.replace(/[|\]]/g,'_')}|${meta.mime}]]`});toast('Média partagé');route()}catch(x){toast(x.message||'Échec',1)}};
};
// Communautés : tous les groupes d'un établissement réunis, avec son groupe général
async function communities(){
  const[gs,es]=await Promise.all([q(db.from('discussion_groups').select('*').order('group_type').order('title')),q(db.from('establishments').select('id,name').order('name'))]);
  const grid=$('#app .grid');if(!grid)return;
  const en=new Map(es.map(e=>[e.id,e.name])),ped=gs.filter(g=>!g.establishment_id),by=new Map();
  gs.filter(g=>g.establishment_id).forEach(g=>{if(!by.has(g.establishment_id))by.set(g.establishment_id,[]);by.get(g.establishment_id).push(g)});
  const gcard=g=>`<div class="row" style="justify-content:space-between;margin:.25rem 0"><span>${g.group_type==='establishment'?'⭐ Groupe général':esc(g.title)}</span><span><a class="btn sm" href="#/groupes/${g.id}">Ouvrir</a>${admin&&['establishment','establishment_custom'].includes(g.group_type)?` <button class="btn sm danger" data-gdel="${g.id}">Supprimer</button>`:''}</span></div>`;
  grid.outerHTML=`<h3 class="sep">Espaces pédagogiques</h3><div class="grid">${ped.map(g=>`<article class="card"><h3>${esc(g.title)}</h3><span class="tag">${esc(String(g.group_type).replaceAll('_',' '))}</span><br><a class="btn sm" href="#/groupes/${g.id}">Ouvrir le groupe</a></article>`).join('')||'<p>Aucun groupe.</p>'}</div><h3 class="sep">Communautés des établissements</h3><div class="grid">${[...by.entries()].map(([id,list])=>`<article class="card"><h3>${esc(en.get(id)||'Établissement '+id)}</h3>${list.sort((a,b)=>(b.group_type==='establishment')-(a.group_type==='establishment')).map(gcard).join('')}<a class="small" href="#/etablissement/${id}">Voir l’établissement</a></article>`).join('')||'<p>Aucune communauté.</p>'}</div>`;
  $('#app').querySelectorAll('[data-gdel]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer définitivement ce groupe et son contenu ?'))return;const r=await db.rpc('delete_efx_establishment_group',{p_group:+b.dataset.gdel});r.error?toast(r.error.message,1):(toast('Groupe supprimé'),route())});
}

// ---------- Espace : bouton vers le groupe correspondant + discussion ----------
const _ES=R.espace;
R.espace=async arg=>{
  const[key,tab]=keyOf(arg).split('|');
  if(tab==='discussion'||tab==='groupe'){
    if(need()||needSub('Espace'))return;
    const role=await spaceRole(key);if(!role)return set(denied);
    const t=await spaceTitle(key),r=await db.rpc('efx_open_space_group',{p_space:key,p_title:'Groupe · '+t});
    if(!r.error&&r.data){location.hash='#/groupes/'+r.data;return}
    // repli : discussion intégrée de l'espace
    return chatTabNew(key,`<p><a class="small" href="#/espace/${encodeURIComponent(key)}">← ${esc(t)}</a></p><h2>Discussion</h2>`);
  }
  await _ES(arg);
  if(!tab&&$('#app section.spcard h2'))$('#app section.spcard h2').insertAdjacentHTML('afterend',`<p><a class="btn" href="#/espace/${encodeURIComponent(key+'|groupe')}">👥 Groupe de discussion de l’espace</a></p>`);
};
async function chatTabNew(key,head){
  const mm=new Map(((await db.rpc('efx_space_members',{p_space:key})).data||[]).map(m=>[m.user_id,m]));
  set(head+`<div id="sp-log" class="efx-group-chat"></div><form id="sp-send" class="efx-group-composer"><input name="b" maxlength="900" placeholder="Votre message…" autocomplete="off"><button class="btn">Envoyer</button><button class="btn alt" type="button" id="sp-rec">🎙️ Vocal</button></form>`);
  const S=chatSetup({log:$('#sp-log'),form:$('#sp-send'),input:$('#sp-send [name=b]'),
    getMsgs:async()=>({ms:(await q(db.from('space_messages').select('*').eq('space_key',key).order('id',{ascending:true}).limit(300))),pm:mm}),
    send:async b=>{const r=await db.from('space_messages').insert({space_key:key,body:b,message_type:'text'});if(r.error)throw r.error},
    upload:f=>fileUp(f,'spaces/'+safeName(key)),
    del:async id=>{const r=await db.from('space_messages').delete().eq('id',id);if(r.error)throw r.error}});
  await S.draw(true);clearInterval(window.__spT);window.__spT=setInterval(()=>{if(!$('#sp-log')){clearInterval(window.__spT);return}if(!document.hidden)S.draw()},6000);
  $('#sp-rec').onclick=()=>voiceToggle($('#sp-rec'),async blob=>{const f=await fileUp(new File([blob],'vocal.webm',{type:blob.type}),'spaces/'+safeName(key));const r=await db.from('space_messages').insert({space_key:key,body:`[[file:${f.path}|Message vocal|${f.mime}]]`});if(r.error)throw r.error;S.draw(true)});
}

// ---------- Tableau de bord : documents délivrés, suppressions, cahier, étapes et tarifs ----------
let _docs=new Map();
async function adminDocs(){
  const[cs,as,ps]=await Promise.all([q(db.from('certificates').select('*').order('id',{ascending:false})),q(db.from('attestations').select('*').order('id',{ascending:false})),q(db.from('profiles').select('id,full_name'))]);
  const nm=new Map(ps.map(p=>[p.id,p.full_name]));_docs=new Map();
  const rows=[...cs.map(c=>({k:'certificat',r:c})),...as.map(a=>({k:'attestation',r:a}))];
  rows.forEach(x=>_docs.set(x.k[0]+x.r.id,x));
  set(`${adminBack}<h2>Attestations et certificats délivrés</h2><p class="small">Un document révoqué n’est plus vérifiable sur le site (code QR et page Vérification).</p><div class="tw"><table><tr><th>Type</th><th>N°</th><th>Titulaire</th><th>Date</th><th>État</th><th>Actions</th></tr>${rows.map(({k,r})=>{const id=k[0]+r.id,d=r.data||{},who=d._nom||d.nom||nm.get(r.user_id)||'';return `<tr><td>${k}</td><td>${esc(r.no)}</td><td>${esc(who)}</td><td>${r.created_at?dt(r.created_at):''}</td><td>${r.revoked_at?`<span style="color:var(--ko)">révoqué</span>${r.revoked_reason?' · '+esc(r.revoked_reason):''}`:'<span class="ok">valide</span>'}</td><td><button class="btn sm alt" data-op="${id}">Ouvrir</button> <button class="btn sm" data-dl="${id}">Télécharger</button> ${r.revoked_at?`<button class="btn sm" data-rs="${id}">Rétablir</button>`:`<button class="btn sm danger" data-rv="${id}">Révoquer</button>`}</td></tr>`}).join('')||'<tr><td colspan="6">Aucun document délivré.</td></tr>'}</table></div>`);
  const pdf=async(id,open)=>{const x=_docs.get(id);window.__pdfOpen=open;try{x.k==='certificat'?await certPdf(x.r):await attPdf(x.r)}finally{window.__pdfOpen=false}};
  $('#app').querySelectorAll('[data-op]').forEach(b=>b.onclick=()=>pdf(b.dataset.op,true));
  $('#app').querySelectorAll('[data-dl]').forEach(b=>b.onclick=()=>pdf(b.dataset.dl,false));
  $('#app').querySelectorAll('[data-rv]').forEach(b=>b.onclick=async()=>{const x=_docs.get(b.dataset.rv),why=prompt('Motif de la révocation (facultatif)');if(why===null)return;const r=await db.rpc('efx_revoke_document',{p_kind:x.k,p_id:x.r.id,p_reason:why||null});r.error?toast(r.error.message,1):(toast('Document révoqué'),route())});
  $('#app').querySelectorAll('[data-rs]').forEach(b=>b.onclick=async()=>{const x=_docs.get(b.dataset.rs);const r=await db.rpc('efx_restore_document',{p_kind:x.k,p_id:x.r.id});r.error?toast(r.error.message,1):(toast('Document rétabli'),route())});
}
window.efxSave=(doc,name)=>{if(window.__pdfOpen){window.open(doc.output('bloburl'),'_blank')}else doc.save(name)};

const delCard=async()=>{
  const pend=(await q(db.from('account_deletion_requests').select('id').eq('user_id',user.id).eq('status','pending')))[0];
  return `<div class="card" id="del-card"><h3>Supprimer mon compte</h3>${pend?'<p>Votre demande de suppression est en cours d’examen par l’administrateur.</p>':'<p class="small">Votre demande sera transmise à l’administrateur, qui validera la suppression de votre compte et de vos données.</p><button class="btn danger" id="del-ask">Demander à supprimer mon compte</button>'}</div>`;
};
const bindDel=()=>$('#del-ask')?.addEventListener('click',async()=>{
  if(!confirm('Demander la suppression définitive de votre compte ?'))return;
  const r=await db.from('account_deletion_requests').insert({user_id:user.id,full_name:profile?.full_name||null,email:user.email});
  if(r.error)return toast(r.error.message,1);
  try{fetch('https://formsubmit.co/ajax/'+CFG.mail,{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify({_subject:'EFX STUDYPLACE : demande de suppression de compte',nom:profile?.full_name||'',email:user.email,message:'Cet utilisateur demande la suppression de son compte. Validez-la dans Tableau de bord > Suppressions de compte.'})})}catch(e){}
  toast('Demande envoyée à l’administrateur');route();
});
const _CO2=R.compte;
R.compte=async()=>{await _CO2();if(!user||!$('#app'))return;$('#app').insertAdjacentHTML('beforeend',await delCard());bindDel();reconcileAuto()};
async function reconcileAuto(){
  try{
    if(!window.EFX_AUTOPAY)return;
    const rows=await q(db.from('payments').select('id').eq('user_id',user.id).eq('status','pending').eq('method','campay').limit(6));
    if(!rows.length)return;
    const res=await Promise.all(rows.map(r=>db.functions.invoke('campay-pay',{body:{action:'check',payment_id:r.id}})));
    if(res.some(r=>r.data?.status==='SUCCESSFUL')){toast('Paiement confirmé');setTimeout(()=>location.reload(),1200)}
    else if(res.some(r=>r.data?.status==='FAILED'))route();
  }catch(e){}
}
const _PA=R.parametres;
R.parametres=async(...a)=>{await _PA(...a);if(!user||!$('#app'))return;$('#app').insertAdjacentHTML('beforeend',await delCard());bindDel()};
async function adminDeletions(){
  const rows=await q(db.from('account_deletion_requests').select('*').order('id',{ascending:false}));
  set(`${adminBack}<h2>Demandes de suppression de compte</h2><div class="tw"><table><tr><th>Date</th><th>Nom</th><th>E-mail</th><th>État</th><th></th></tr>${rows.map(x=>`<tr><td>${dt(x.created_at)}</td><td>${esc(x.full_name||'')}</td><td>${esc(x.email||'')}</td><td>${x.status==='pending'?'en attente':x.status==='done'?'supprimé':'refusé'}</td><td>${x.status==='pending'?`<button class="btn sm danger" data-ok="${x.id}">Valider la suppression</button> <button class="btn sm alt" data-no="${x.id}">Refuser</button>`:''}</td></tr>`).join('')||'<tr><td colspan="5">Aucune demande.</td></tr>'}</table></div>`);
  $('#app').querySelectorAll('[data-ok]').forEach(b=>b.onclick=async()=>{if(!confirm('Supprimer définitivement ce compte et ses données ?'))return;const r=await db.rpc('efx_delete_account',{p_request:+b.dataset.ok});r.error?toast(r.error.message,1):(toast('Compte supprimé'),route())});
  $('#app').querySelectorAll('[data-no]').forEach(b=>b.onclick=async()=>{const r=await db.from('account_deletion_requests').update({status:'rejected',handled_at:new Date().toISOString()}).eq('id',+b.dataset.no);r.error?toast(r.error.message,1):route()});
}

const CAHIER={v:'4.2',d:'16/12/2026',sections:[
 ['1. Objet',['Plateforme numérique de révision, d’études, de formation et de remise à niveau pour élèves, étudiants, enseignants et établissements, utilisable sur téléphone, tablette et ordinateur (affichage adapté à la taille de l’écran, installable).']],
 ['2. Acteurs et accès',['Administrateur : seul à gérer tarifs, moyens de paiement, validations, affectations, primes, paiements, documents délivrés et suppressions de compte ; enseignant par défaut dans tous les espaces ; gestionnaire par défaut de tous les établissements.','Étudiant, élève, enseignant, gestionnaire d’établissement : inscription par formulaire propre au profil, contenu présenté selon le profil.','Visiteur : aucun contenu sans inscription ou connexion.','Chaque utilisateur peut demander la suppression de son compte (Compte et Paramètres) ; l’administrateur est notifié et valide.']],
 ['3. Abonnements et paiements',['Formules mensuelle, trimestrielle, semestrielle, annuelle pour chaque profil ; prix et critères modifiables dans le tableau de bord.','Moyens de paiement gérés dans le tableau de bord (MTN Mobile Money et Orange Money par défaut) ; validation des paiements par l’administrateur.','Agenda, formations, cours de répétition, live, groupes et fonctions d’ajout : abonnement actif obligatoire.']],
 ['4. Espaces de formation et de répétition',['Chaque formation et chaque classe/niveau a sa page à tuiles : Présentation, Cours PDF, Vidéos, Images, Audios, Membres, Discussion (groupe de l’espace), LIVE, Formulaires, Évaluation, Notes.','Formulaires reliables à une formation ou à une classe ; étapes et tarifs modifiables par l’administrateur.','Gestion des espaces dans le tableau de bord : membres, enseignants, contenus, épreuves, affectations.']],
 ['5. Évaluations',['Évaluation des membres par l’administrateur (/20), primes réservées aux moyennes ≥ 18/20.','Épreuves en ligne : fichier, durée, barème sur 20, question bonus ≤ 2, correction par question, notes publiées, PDF par matricule, rattrapage sous 48 h, 2/20 automatique, évaluation au moins toutes les 2 semaines.','Note finale = moyenne générale des évaluations, inscrite sur l’attestation ou le certificat avec le matricule.','Matricule AAEFXSP + 5 chiffres, unique et personnel, identique dans tous les espaces.']],
 ['6. Rémunération des enseignants',['Taux fixé à l’affectation ; gain mensuel dès le premier téléversement et tant que l’enseignant est affecté ; primes ajoutées au salaire ; paiements et primes validés par l’administrateur seul ; consultation dans Mon compte.']],
 ['7. Discussions et groupes',['Groupes par niveau/classe, par catégorie et généraux ; communautés d’établissement regroupant tous les groupes de l’établissement avec un groupe général.','Tous les espaces de discussion : messages texte, vocaux et fichiers intégrés dans la conversation (et listés dans l’onglet Médias) ; chaque message porte photo, nom, date, heure et flèche de réponse ; séparateur de jour ; réponses dans leur propre bulle avec aperçu du message cité.','Pas de message direct enseignant–élève (hors administrateur) ; suppression d’un média ou message par l’administrateur.']],
 ['8. Établissements',['Enregistrement avec coordonnées du gestionnaire inscrit ; activités ajoutées/supprimées par le gestionnaire (et par l’administrateur) ; abonnement des utilisateurs à un établissement, participation aux activités et recrutements.']],
 ['9. Produits et services',['Une page par produit et par service (présentation, médias en tuiles, ajout au panier) ; deux paniers (produits, services) ; paiement par les moyens du site ; commandes validées par l’administrateur.']],
 ['10. Documents officiels',['Attestations et certificats : ouverture, téléchargement et révocation par l’administrateur ; un document révoqué n’est plus vérifiable (code QR, page Vérification).']],
 ['11. Agenda, médias, assistant',['Agenda avec scan d’emploi du temps limité aux créneaux occupés ; lecteur multimédia du site ; photo de profil agrandissable et rognable.','Assistant EFX : explique le site et guide chaque utilisateur selon son profil et ses accès.']],
 ['12. Contraintes techniques',['Application web une page (HTML, CSS, JavaScript), Supabase (base, authentification, stockage), PDF générés dans le navigateur, mode clair/sombre, français/anglais, politique de confidentialité.']]
]};
function cahierPdf(){
  const doc=pdfNew(false);if(!doc)return;let y=20;
  doc.setFont('helvetica','bold');doc.setFontSize(15);doc.text(T_('Cahier des charges - EFX STUDYPLACE'),14,y);y+=7;
  doc.setFont('helvetica','normal');doc.setFontSize(9);doc.text(T_('Version '+CAHIER.v+' - mis à jour le '+CAHIER.d),14,y);y+=9;
  for(const[t,items]of CAHIER.sections){
    if(y>PG.H-30){doc.addPage();y=20}
    doc.setFont('helvetica','bold');doc.setFontSize(12);doc.text(T_(t),14,y);y+=6;doc.setFont('helvetica','normal');doc.setFontSize(10);
    for(const it of items)for(const l of doc.splitTextToSize(T_('- '+it),PG.W-28)){if(y>PG.H-15){doc.addPage();y=20}doc.text(l,14,y);y+=5}
    y+=3;
  }
  doc.save('cahier-des-charges-efx-studyplace.pdf');
}
function adminCahier(){
  set(`${adminBack}<h2>Cahier des charges</h2><p class="small">Version ${CAHIER.v} · mis à jour le ${CAHIER.d} · visible uniquement par l’administrateur. Il suit l’évolution du site.</p><p><button class="btn" id="cah-dl">⬇ Télécharger en PDF</button></p>${CAHIER.sections.map(([t,it])=>`<div class="card"><h3>${esc(t)}</h3><ul>${it.map(x=>`<li>${esc(x)}</li>`).join('')}</ul></div>`).join('')}`);
  $('#cah-dl').onclick=cahierPdf;
}
R.cahier=()=>admin?(location.hash='#/admin/cahier'):set(denied);

async function adminSteps(){
  const[fs,rp,fee]=await Promise.all([q(db.from('forms').select('*').eq('is_formation',true).order('id',{ascending:false})),q(db.from('repetition_plans').select('*').order('id',{ascending:false})),q(db.from('settings').select('*').eq('key','fee_repetition'))]);
  set(`${adminBack}<h2>Étapes et tarifs</h2><h3>Formations</h3>${fs.map(f=>`<form class="card" data-fid="${f.id}"><h4>${esc(f.title)}</h4><div class="fields"><label>Titre<input name="title" value="${esc(f.title)}" required></label><label>Durée<input name="duration" value="${esc(f.duration||'')}"></label><label>Frais (FCFA)<input name="fee" type="number" min="0" value="${f.payment_amount||0}"></label></div><label>Étapes (une par ligne)<textarea name="steps" rows="5">${esc((f.steps||[]).join('\n'))}</textarea></label><button class="btn sm">Enregistrer</button></form>`).join('')||'<p>Aucune formation.</p>'}
  <h3 class="sep">Cours de répétition</h3><form id="fee-f" class="card"><label>Tarif unique par défaut (FCFA)<input name="fee" type="number" min="0" value="${esc(fee[0]?.value||'0')}"></label><button class="btn sm">Enregistrer</button></form><div class="tw"><table><tr><th>Formule</th><th>Prix (FCFA)</th><th></th></tr>${rp.map(p=>`<tr><td><input data-rl="${p.id}" value="${esc(p.label)}"></td><td><input data-rp="${p.id}" type="number" min="0" value="${p.price}"></td><td><button class="btn sm" data-rsv="${p.id}">Enregistrer</button></td></tr>`).join('')||'<tr><td colspan="3">Aucune formule (ajoutez-en dans Tarifs).</td></tr>'}</table></div>`);
  $('#app').querySelectorAll('[data-fid]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const r=await db.from('forms').update({title:f.title.value.trim(),duration:f.duration.value||null,payment_amount:Math.max(0,+f.fee.value||0),steps:f.steps.value.split('\n').map(x=>x.trim()).filter(Boolean)}).eq('id',+f.dataset.fid);r.error?toast(r.error.message,1):toast('Formation mise à jour')});
  $('#fee-f').onsubmit=async e=>{e.preventDefault();const r=await db.from('settings').upsert({key:'fee_repetition',value:String(Math.max(0,+e.target.fee.value||0))});r.error?toast(r.error.message,1):toast('Tarif enregistré')};
  $('#app').querySelectorAll('[data-rsv]').forEach(b=>b.onclick=async()=>{const id=+b.dataset.rsv,r=await db.from('repetition_plans').update({label:$(`[data-rl="${id}"]`).value.trim(),price:Math.max(0,+$(`[data-rp="${id}"]`).value||0)}).eq('id',id);r.error?toast(r.error.message,1):toast('Tarif mis à jour')});
}
window.EFX_SPACE_OPTS='';
async function preloadSpaceOpts(){
  const fs=await q(db.from('forms').select('id,title').eq('is_formation',true).order('title'));
  window.EFX_SPACE_OPTS=`<optgroup label="Formations">${fs.map(f=>`<option value="f:${f.id}">${esc(f.title)}</option>`).join('')}</optgroup><optgroup label="Cours de répétition">${repKeys().map(([,k])=>`<option value="r:${esc(k)}">${esc(repName(k))}</option>`).join('')}</optgroup>`;
}
// Formulaires reliés : affichage dans l'espace
const _ES2=R.espace;
R.espace=async arg=>{
  const[key,tab]=keyOf(arg).split('|');
  await _ES2(arg);
  if(tab==='formulaires'&&$('#app h2')){
    const fs=await q(db.from('forms').select('id,title,description').eq('space_key',key).eq('is_active',true));
    if(fs.length)$('#app').insertAdjacentHTML('beforeend',`<h3>Formulaires de l’espace</h3><div class="grid">${fs.map(f=>`<div class="card"><h3>${esc(f.title)}</h3><p>${esc(f.description||'')}</p><a class="btn sm" href="#/candidature/f${f.id}">Remplir</a></div>`).join('')}</div>`);
  }
};

// ---------- Produits et services : pages, paniers, paiement ----------
const cartCount=async t=>(await q(db.from('cart_items').select('id').eq('cart_type',t))).length;
async function addToCart(type,ref,title,price,qty){
  if(!user)return location.hash='#/connexion';
  const ex=(await q(db.from('cart_items').select('*').eq('cart_type',type).eq('item_ref',ref)))[0];
  const r=ex?await db.from('cart_items').update({qty:ex.qty+qty}).eq('id',ex.id):await db.from('cart_items').insert({cart_type:type,item_ref:ref,title,unit_price:price||0,qty});
  r.error?toast(r.error.message,1):toast('Ajouté au panier');
}
function mediaTiles(list,tab,base,extra){
  const T=encodeURIComponent,tile=(id,l,ic)=>`<a class="tile" href="#/${base}/${T(extra+'|'+id)}">${ico(ic)}<span>${l}</span></a>`;
  return tile('presentation','Présentation','info')+tile('photos','Photos','image')+tile('videos','Vidéos','video')+tile('docs','Documents','file')+`<a class="tile" href="#/panier/${base==='produit'?'product':'service'}">${ico('clip')}<span>Panier</span></a>`;
}
const mediaTab=(list,tab)=>{const K={photos:['image'],videos:['video'],docs:['pdf','word','excel','powerpoint','autre','audio']}[tab]||[];const l=list.filter(c=>K.includes(c.kind));return `<div class="grid">${l.map(c=>c.kind==='image'&&c.file_path?`<div class="card"><h3>${esc(c.title)}</h3><button class="btn sm" onclick="openFile(${c.id})">Ouvrir</button></div>`:contentCard(c)).join('')||'<p>Aucun média.</p>'}</div>`};
R.produit=async arg=>{
  if(need())return;const[id,tab]=keyOf(arg).split('|');await loadAll();
  const c=_c.find(x=>x.id===+id&&x.section==='service'&&canSee(x));if(!c)return set('<div class="card"><p>Produit introuvable.</p><a class="btn" href="#/services">Produits et services</a></div>');
  const media=_c.filter(x=>x.section==='service'&&canSee(x)&&(x.id===c.id||(x.service_key===c.service_key&&x.title===c.title)));
  const T=encodeURIComponent,back=`<p><a class="small" href="#/produit/${c.id}">← Page : Produit — ${esc(c.title)}</a></p>`;
  if(!tab)return set(`<section class="spcard"><h2>Page : Produit — ${esc(c.title)}</h2><div class="tiles">${mediaTiles(media,'',"produit",String(c.id))}</div></section>`);
  if(tab==='presentation')return set(`${back}<h2>Présentation</h2><div class="card"><p>${esc(c.description||'')}</p><p class="small">${esc([c.annee_academique,c.filiere,c.niveau].filter(Boolean).join(' · '))}</p><p><b>${c.price?fmt(c.price):'Prix sur devis'}</b></p><div class="row"><label>Quantité<input id="pq" type="number" min="1" value="1" style="max-width:6rem"></label><button class="btn" id="pa">🛒 Ajouter au panier</button><a class="btn alt" href="#/panier/product">Voir mon panier</a></div></div>`),$('#pa').onclick=()=>addToCart('product','c:'+c.id,c.title,c.price||0,Math.max(1,+$('#pq').value||1));
  return set(`${back}<h2>${tab==='photos'?'Photos':tab==='videos'?'Vidéos':'Documents'}</h2>${mediaTab(media,tab)}`);
};
R.service=async arg=>{
  if(need())return;const raw=keyOf(arg);
  // clé du service = « Catégorie|Titre » ; l'onglet suit « ## »
  const[k2,t2]=raw.split('##'),skey=k2,sTitle=skey.split('|')[1]||skey.split('|')[0];await loadAll();
  const sv=(await q(db.from('services').select('*').eq('title',sTitle)))[0]||{},media=_c.filter(x=>x.section==='service'&&canSee(x)&&x.service_key===skey);
  const E=encodeURIComponent,link=t=>`#/service/${E(skey+(t?'##'+t:''))}`,tile=(id,l,ic)=>`<a class="tile" href="${link(id)}">${ico(ic)}<span>${l}</span></a>`;
  const back=`<p><a class="small" href="${link('')}">← Page : Service — ${esc(sTitle)}</a></p>`;
  if(!t2)return set(`<section class="spcard"><h2>Page : Service — ${esc(sTitle)}</h2><div class="tiles">${tile('presentation','Présentation','info')}${tile('photos','Photos','image')}${tile('videos','Vidéos','video')}${tile('docs','Documents','file')}<a class="tile" href="#/panier/service">${ico('clip')}<span>Panier</span></a></div></section>`);
  if(t2==='presentation'){set(`${back}<h2>Présentation</h2><div class="card"><p>${esc(sv.description||'Service proposé par EFX STUDYPLACE.')}</p><p><b>${sv.price?fmt(sv.price):'Prix sur devis'}</b></p><div class="row"><label>Quantité<input id="pq" type="number" min="1" value="1" style="max-width:6rem"></label><button class="btn" id="pa">🛒 Ajouter au panier</button><a class="btn alt" href="#/panier/service">Voir mon panier</a></div></div>`);return $('#pa').onclick=()=>addToCart('service','s:'+skey,sTitle,sv.price||0,Math.max(1,+$('#pq').value||1))}
  set(`${back}<h2>${t2==='photos'?'Photos':t2==='videos'?'Vidéos':'Documents'}</h2>${mediaTab(media,t2)}`);
};
R.panier=async arg=>{
  if(need())return;const type=keyOf(arg)==='service'?'service':'product';
  const items=await q(db.from('cart_items').select('*').eq('cart_type',type).order('id')),total=items.reduce((s,i)=>s+(+i.unit_price||0)*i.qty,0);
  const tabs=`<div class="tabs"><a class="btn sm ${type==='product'?'':'alt'}" href="#/panier/product">🛒 Panier produits</a><a class="btn sm ${type==='service'?'':'alt'}" href="#/panier/service">🛠️ Panier services</a><a class="btn sm alt" href="#/services">Continuer mes achats</a></div>`;
  set(`<h2>Mon panier ${type==='product'?'de produits':'de services'}</h2>${tabs}${items.length?`<div class="tw"><table><tr><th>Article</th><th>Prix</th><th>Qté</th><th>Total</th><th></th></tr>${items.map(i=>`<tr><td>${esc(i.title)}</td><td>${i.unit_price?fmt(i.unit_price):'sur devis'}</td><td><input type="number" min="1" value="${i.qty}" data-q="${i.id}" style="max-width:5rem"></td><td>${fmt((+i.unit_price||0)*i.qty)}</td><td><button class="btn sm danger" data-x="${i.id}">Retirer</button></td></tr>`).join('')}</table></div><p><b>Total : ${fmt(total)}</b></p>
  <form id="co" class="card"><h3>Commander</h3><div class="fields"><label>Nom<input name="name" value="${esc(profile?.full_name||'')}" required></label><label>Téléphone<input name="phone" type="tel" value="${esc(profile?.phone||'')}" required></label></div>${total>0?`<label>Moyen de paiement<select name="meth">${payOpts()}</select></label><p id="co-ins" class="card"></p><label>Référence de la transaction<input name="ref" required minlength="4"></label>`:'<p class="small">Articles sur devis : l’administrateur vous recontactera.</p>'}<button class="btn">${total>0?'Payer et commander':'Envoyer la commande'}</button></form>`:'<p>Votre panier est vide.</p>'}`);
  if(!items.length)return;
  const ins=()=>{const f=$('#co');if(!f.meth)return;const m=payM(f.meth.value);$('#co-ins').innerHTML=`Envoyez <b>${fmt(total)}</b> au <b>${esc(m.number)}</b> (${esc(m.label)}) puis saisissez la référence reçue.${m.instructions?' '+esc(m.instructions):''}`};
  $('#co').onchange=ins;ins();
  $('#app').querySelectorAll('[data-q]').forEach(i=>i.onchange=async()=>{await db.from('cart_items').update({qty:Math.max(1,+i.value||1)}).eq('id',+i.dataset.q);route()});
  $('#app').querySelectorAll('[data-x]').forEach(b=>b.onclick=async()=>{await db.from('cart_items').delete().eq('id',+b.dataset.x);route()});
  $('#co').onsubmit=async e=>{
    e.preventDefault();const f=e.target;let pid=null;
    if(total>0){const p=await db.from('payments').insert({user_id:user.id,plan_id:'cart-'+type+'-'+Date.now(),amount:total,method:f.meth.value,tx_ref:f.ref.value.trim()}).select('id').single();if(p.error)return toast(p.error.code==='23505'?'Cette référence a déjà été utilisée':p.error.message,1);pid=p.data.id}
    const o=await db.from('orders').insert(items.map(i=>({user_id:user.id,service_key:i.item_ref,title:i.title,name:f.name.value.trim(),phone:f.phone.value.trim(),quantity:i.qty,details:'Panier '+(type==='product'?'produits':'services')+(pid?' · paiement n° '+pid:' · sur devis'),payment_id:pid})));
    if(o.error)return toast(o.error.message,1);
    await db.from('cart_items').delete().eq('cart_type',type);toast(pid?'Commande enregistrée : paiement en cours de vérification':'Commande envoyée');location.hash='#/compte';
  };
};
const _SV=R.services;
R.services=async a=>{await _SV(a);if($('#app h2'))$('#app h2').insertAdjacentHTML('afterend','<p class="row"><a class="btn sm" href="#/panier/product">🛒 Panier produits</a><a class="btn sm" href="#/panier/service">🛠️ Panier services</a></p>')};

// ---------- Administration : nouveaux onglets ----------
const _AD2=R.admin;
R.admin=async tab=>{
  if(['documents','suppressions','cahier','etapes-tarifs','moyens-paiement'].includes(tab)){
    if(need())return;if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2></div>');
    return tab==='documents'?adminDocs():tab==='suppressions'?adminDeletions():tab==='cahier'?adminCahier():tab==='etapes-tarifs'?adminSteps():adminPayMethods();
  }
  if(tab==='formulaires')await preloadSpaceOpts();
  return _AD2(tab);
};

// ---------- Assistant EFX : guide selon le profil et les accès ----------
window.efxGuide=()=>{
  if(!user)return 'Pour commencer : choisissez votre profil (étudiant, élève, enseignant ou établissement), créez votre compte puis connectez-vous. Sans compte, aucun contenu n’est accessible. Ensuite, abonnez-vous pour débloquer toutes les rubriques.';
  const st=admin?'admin':profile?.statut||'etudiant',ab=(sub||admin)?'Votre abonnement est actif.':'Vous n’avez pas d’abonnement actif : rendez-vous dans Abonnement pour accéder à l’agenda, aux formations, aux cours de répétition, au live et aux groupes.';
  const common='Mon compte : photo, matricule, documents et demande de suppression. Services : pages produits/services et paniers. Vérification : contrôle d’un certificat ou d’une attestation.';
  const by={
    admin:'Vous êtes administrateur : le tableau de bord vous permet de gérer contenus, utilisateurs, tarifs et moyens de paiement, validations, espaces de répétition, évaluations, paie et primes, documents délivrés (ouvrir, télécharger, révoquer), suppressions de compte et cahier des charges.',
    etudiant:'Profil étudiant : cours par filière et niveau, Culture, Formations et Cours de répétition (inscription puis page de l’espace avec contenus, épreuves, notes, discussion et live), agenda, groupes, projets, établissements.',
    eleve:'Profil élève : cours de répétition de votre classe (page de l’espace avec contenus, épreuves à passer pendant la durée fixée, rattrapage sous 48 h, notes et moyenne générale), formations, agenda, groupes.',
    enseignant:'Profil enseignant : postulez à une formation ou à un cours de répétition (ou acceptez une affectation), puis dans votre espace ajoutez des contenus, créez des épreuves, corrigez, publiez les notes ; suivez votre rémunération dans Mon compte. Vous échangez avec les autres enseignants dans les groupes.',
    etablissement:'Profil établissement : présentez votre établissement, gérez ses activités et recrutements, animez la communauté et ses groupes.'
  };
  return `${by[st]||by.etudiant} ${ab} ${common}`;
};
const _small0=small;
small=function(n){
  if(/(^|\b)(guide|guide moi|guidez moi|mon guide|que puis je faire|que peux je faire|mes acces|mes droits|comment utiliser|comment ca marche|fonctionnement du site|mode d emploi|par ou commencer|comment demarrer|aide moi a utiliser)(\b|$)/.test(n))return efxGuide();
  return _small0(n);
};


// ======================= v4.3 : LIVE selon l'espace =======================
async function canLiveInGroup(gid){
  if(admin)return{ok:true};
  const[g]=await q(db.from('discussion_groups').select('*').eq('id',gid)),[m]=await q(db.from('discussion_group_members').select('member_role').eq('group_id',gid).eq('user_id',user.id));
  if(!g||!m)return{ok:false,why:'Vous ne faites pas partie de ce groupe.'};
  if(g.space_key){const r=await db.rpc('efx_space_teacher',{p_space:g.space_key});return r.data?{ok:true}:{ok:false,why:'Dans un espace de cours ou de formation, seuls les enseignants peuvent lancer ou programmer un LIVE.'}}
  if(g.establishment_id){
    const est=(await q(db.from('establishments').select('manager_id').eq('id',g.establishment_id)))[0];
    return ['owner','moderator'].includes(m.member_role)||est?.manager_id===user.id?{ok:true}:{ok:false,why:'Dans une communauté d’établissement, seuls les administrateurs du groupe peuvent lancer ou programmer un LIVE.'};
  }
  if(/(formation|repetition|cours|course|niveau|level|class)/i.test(g.group_type||'')&&profile?.statut!=='enseignant')return{ok:false,why:'Dans cet espace, seuls les enseignants peuvent lancer ou programmer un LIVE.'};
  return{ok:true};
}
const _GR3=R.groupes;
R.groupes=async a=>{
  await _GR3(a);
  const m=/^#\/groupes\/(\d+)/.exec(location.hash),btn=$('#group-live');if(!m||!btn)return;
  const r=await canLiveInGroup(+m[1]);if(r.ok)return;
  btn.disabled=true;btn.insertAdjacentHTML('afterend',`<p class="small" role="status">${esc(r.why)}</p>`);
};
async function liveTab(key,head){
  const role=await spaceRole(key),t=await spaceTitle(key);
  const g=await db.rpc('efx_open_space_group',{p_space:key,p_title:'Groupe · '+t});
  if(g.error||!g.data)return set(`${head}<div class="card"><p>Le groupe de cet espace n’est pas disponible pour le moment : les lives de l’espace passent par lui.</p><a class="btn" href="#/live">Ouvrir LIVE</a></div>`);
  const gid=g.data,evs=await q(db.from('live_events').select('*').eq('group_id',gid).order('starts_at',{ascending:false}).limit(30)),isT=role==='teacher';
  set(`${head}${isT?`<form id="lv-f" class="card"><h3>Lancer ou programmer un LIVE</h3><div class="fields"><label>Titre<input name="title" required maxlength="100" value="LIVE · ${esc(t)}"></label><label>Début (programmation)<input name="start" type="datetime-local"></label><label>Durée (min)<input name="dur" type="number" min="10" max="360" value="60"></label></div><button class="btn" data-m="now">🔴 Lancer maintenant</button> <button class="btn alt" data-m="sched">📅 Programmer</button></form>`:'<div class="card"><p class="small">Dans un espace de cours ou de formation, seuls les enseignants peuvent lancer ou programmer un LIVE. Vous pouvez rejoindre ceux de votre espace ci-dessous.</p></div>'}<h3>LIVE de l’espace</h3><div class="grid">${evs.map(e=>{const past=livePast(e);return `<div class="card"><span class="tag">${past?'Passé de '+liveAgo(e):e.status==='live'?'En direct':'Programmé'}</span><h3>${esc(e.title)}</h3><p class="small">${new Date(e.starts_at).toLocaleString(LOC)}</p>${!past&&e.status!=='cancelled'?`<button class="btn sm" onclick="liveOpenRoom(${e.id})">Rejoindre</button>`:''}${past&&e.replay_path?`<button class="btn sm alt" onclick="liveReplay(${e.id})">▶ Revivre</button>`:''}</div>`}).join('')||'<p>Aucun LIVE pour cet espace.</p>'}</div>`);
  if(!isT)return;
  const go=async mode=>{
    const f=$('#lv-f'),v=Object.fromEntries(new FormData(f)),start=mode==='now'?new Date():new Date(v.start);
    if(!v.title.trim())return toast('Saisissez le titre',1);
    if(mode==='sched'&&(!v.start||!(start>new Date(Date.now()-60000))))return toast('Choisissez une date future',1);
    const r=await db.from('live_events').insert({title:v.title.trim(),event_type:'discussion',visibility:'all_members',group_id:gid,room_url:'native://'+crypto.randomUUID(),starts_at:start.toISOString(),ends_at:new Date(start.getTime()+(+v.dur||60)*6e4).toISOString(),status:mode==='now'?'live':'scheduled',created_by:user.id}).select('id').single();
    if(r.error)return toast(r.error.message,1);
    const ms=await q(db.from('discussion_group_members').select('user_id').eq('group_id',gid));
    if(ms.length)await db.from('live_event_members').upsert(ms.filter(x=>x.user_id!==user.id).map(x=>({event_id:r.data.id,user_id:x.user_id,response:'accepted'})));
    if(mode==='now')await liveOpenRoom(r.data.id);else{toast('LIVE programmé');route()}
  };
  $('#lv-f').onsubmit=e=>e.preventDefault();
  $('#lv-f').querySelectorAll('[data-m]').forEach(b=>b.onclick=e=>{e.preventDefault();go(b.dataset.m)});
}
const _ES3=R.espace;
R.espace=async arg=>{
  const[key,tab]=keyOf(arg).split('|');
  if(tab==='live'&&['f','r'].includes((key||'')[0])){
    if(need()||needSub('Espace'))return;
    const role=await spaceRole(key);if(!role)return set(denied);
    return liveTab(key,`<p><a class="small" href="#/espace/${encodeURIComponent(key)}">← Retour à l’espace</a></p><h2>LIVE</h2>`);
  }
  return _ES3(arg);
};
const _LV=R.live;
R.live=async(...a)=>{await _LV(...a);if($('#app h2'))$('#app h2').insertAdjacentHTML('afterend','<p class="small">Qui peut lancer un LIVE : dans un espace de cours ou de formation, les enseignants ; dans une communauté d’établissement, les administrateurs du groupe ; dans les autres espaces, tout membre de l’espace. Lancez-le depuis la rubrique LIVE de l’espace ou le groupe concerné.</p>')};


// ======================= v4.5 : paiement automatique CamPay =======================
async function autoPay(paymentId,phone,box){
  const say=(h)=>{if(box&&document.body.contains(box))box.innerHTML=h};
  say('⏳ Envoi de la demande de paiement…');
  const r=await db.functions.invoke('campay-pay',{body:{action:'init',payment_id:paymentId,phone}});
  const err=r.error?(await (r.error.context?.json?.().catch(()=>null)))?.error||r.error.message:r.data?.error;
  if(err){say(`<span style="color:var(--ko)">${esc(err)}</span>`);return false}
  say(`📲 <b>Validez le paiement sur votre téléphone</b> (code PIN).${r.data.ussd_code?`<br>Pas de demande reçue ? Composez ${esc(r.data.ussd_code)}.`:''}<br><span class="small">Cette page se met à jour automatiquement. Ne la fermez pas.</span>`);
  const t0=Date.now();let errs=0;
  while(Date.now()-t0<4*60*1000){
    await new Promise(z=>setTimeout(z,4000));
    if(!box||!document.body.contains(box))return false;
    const c=await db.functions.invoke('campay-pay',{body:{action:'check',payment_id:paymentId}});
    const st=c.data?.status,detail=c.error?(await (c.error.context?.json?.().catch(()=>null)))?.error||c.error.message:c.data?.error||c.data?.detail;
    if(st==='ERROR'||c.error||c.data?.error){if(++errs>=3){say(`<span style="color:var(--ko)">❌ Validation automatique impossible : ${esc(detail||'erreur inconnue')}.</span><br><span class="small">Si vous avez payé, votre paiement reste en attente : l’administrateur le validera.</span>`);return false}continue}
    if(st==='SUCCESSFUL'){say('✅ <b>Paiement confirmé.</b> Votre accès est activé.');toast('Paiement confirmé');setTimeout(()=>{location.hash='#/compte';location.reload()},1800);return true}
    if(st==='FAILED'){say('<span style="color:var(--ko)">❌ Paiement refusé ou annulé. Vous pouvez réessayer.</span>');return false}
    if(st==='MISMATCH'){say('<span style="color:var(--ko)">Le montant reçu est inférieur au montant attendu : contactez l’administrateur.</span>');return false}
  }
  say('⌛ Pas encore de confirmation. Si vous avez payé, patientez quelques minutes : l’administrateur peut aussi valider le paiement.');
  return false;
}
const autoBox=()=>`<div class="card" id="ap-box"><h3>Paiement automatique</h3><label>Numéro Mobile Money (MTN ou Orange)<input id="ap-phone" type="tel" inputmode="numeric" autocomplete="tel" placeholder="6XXXXXXXX" maxlength="15"></label><button type="button" class="btn" id="ap-go">📲 Payer maintenant</button><div id="ap-st" role="status" style="margin-top:.6rem"></div><p class="small">Ou payez manuellement avec le formulaire ci-dessous.</p></div>`;
const refAuto=()=>'AUTO-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const _AB2=R.abonnement;
R.abonnement=async sel=>{
  await _AB2(sel);
  const f=$('#pf');if(!f||!window.EFX_AUTOPAY||$('#ap-box'))return;
  f.insertAdjacentHTML('afterbegin',autoBox());
  $('#ap-go').onclick=async()=>{
    const p=ALLPLANS.find(x=>x.id===f.plan.value),b=$('#ap-go');b.disabled=true;
    const ins=await db.from('payments').insert({user_id:user.id,plan_id:p.id,amount:pr(p),method:'campay',tx_ref:refAuto()}).select('id').single();
    if(ins.error){b.disabled=false;return toast(ins.error.message,1)}
    const ok=await autoPay(ins.data.id,$('#ap-phone').value,$('#ap-st'));if(!ok)b.disabled=false;
  };
};
const _PN=R.panier;
R.panier=async arg=>{
  await _PN(arg);
  const f=$('#co');if(!f||!window.EFX_AUTOPAY||$('#ap-box')||!f.meth)return;
  const type=keyOf(arg)==='service'?'service':'product';
  f.insertAdjacentHTML('beforebegin',autoBox());
  $('#ap-go').onclick=async()=>{
    const b=$('#ap-go');b.disabled=true;
    const items=await q(db.from('cart_items').select('*').eq('cart_type',type)),total=items.reduce((s,i)=>s+(+i.unit_price||0)*i.qty,0);
    if(!items.length||total<=0){b.disabled=false;return toast('Panier vide ou sur devis',1)}
    const name=f.name.value.trim(),phone=f.phone.value.trim();if(!name||!phone){b.disabled=false;return toast('Renseignez votre nom et votre téléphone de contact',1)}
    const p=await db.from('payments').insert({user_id:user.id,plan_id:'cart-'+type+'-'+Date.now(),amount:total,method:'campay',tx_ref:refAuto()}).select('id').single();
    if(p.error){b.disabled=false;return toast(p.error.message,1)}
    const o=await db.from('orders').insert(items.map(i=>({user_id:user.id,service_key:i.item_ref,title:i.title,name,phone,quantity:i.qty,details:'Panier '+(type==='product'?'produits':'services')+' · paiement automatique n° '+p.data.id,payment_id:p.data.id})));
    if(o.error){b.disabled=false;return toast(o.error.message,1)}
    await db.from('cart_items').delete().eq('cart_type',type);
    const ok=await autoPay(p.data.id,$('#ap-phone').value,$('#ap-st'));if(!ok)b.disabled=false;
  };
};

// ======================= v4.6 : anniversaires, assistant, Noël, chargeur =======================
// ---------- Anniversaires ----------
const WISHES=[n=>`Joyeux anniversaire ${n} ! Que cette nouvelle année de vie t’apporte santé, réussite et beaucoup de joie. 🎂`,n=>`Bon anniversaire ${n} ! Toute la communauté EFX STUDYPLACE te souhaite le meilleur pour cette année. 🎉`,n=>`${n}, très joyeux anniversaire ! Que tous tes projets se réalisent et que tes études soient couronnées de succès. 🌟`,n=>`Meilleurs vœux pour ton anniversaire, ${n} ! Courage, persévérance et bonheur au programme. 🎁`,n=>`Hip hip hip hourra ! Joyeux anniversaire ${n} ! 🥳`];
const firstName=n=>String(n||'').trim().split(/\s+/)[0]||'';
const isBirthdayToday=d=>{if(!d)return false;const x=new Date(d),t=new Date();return !isNaN(x)&&x.getUTCMonth()===t.getMonth()&&x.getUTCDate()===t.getDate()};
async function birthdaySync(){
  try{
    const r=await db.rpc('efx_birthday_sync');
    if(r.data>0){await loadNotifs();toast('🎂 Une notification d’anniversaire vous attend dans la cloche',0,8000)}
    if(isBirthdayToday(profile?.birth_date)){const k='efx_bd_'+new Date().toISOString().slice(0,10)+'_'+user.id;if(!localStorage.getItem(k)){localStorage.setItem(k,'1');toast('🎉 Joyeux anniversaire '+firstName(profile.full_name)+' ! — EFX STUDYPLACE',0,9000)}}
  }catch(e){}
}
const _sn0=startNotifs;
startNotifs=function(){_sn0();if(db&&user)birthdaySync()};
R.anniversaires=async()=>{
  if(need())return;
  const b=await db.rpc('efx_birthdays_today'),list=b.data||[],mine=isBirthdayToday(profile?.birth_date);
  set(`<h2>🎂 Anniversaires du jour</h2>${mine?`<div class="card" style="text-align:center"><h3>🎉 Joyeux anniversaire ${esc(profile.full_name||'')} !</h3><p>EFX STUDYPLACE vous souhaite une très belle journée, pleine de joie et de réussite.</p></div>`:''}${list.length?`<p class="small">Souhaitez un joyeux anniversaire à vos camarades : écrivez votre message ou demandez une proposition à l’assistant.</p><div class="grid">${list.map(x=>{const u=avUrl(x.avatar_path);return `<div class="card"><div class="row" style="align-items:center;gap:.6rem">${u?`<img src="${esc(u)}" alt="" style="width:44px;height:44px;border-radius:50%;object-fit:cover">`:'<span style="font-size:1.6rem">👤</span>'}<b>${esc(x.full_name||'Membre')}</b></div>${x.wished?'<p class="ok">✅ Vos vœux ont été envoyés.</p>':`<form data-w="${x.user_id}" data-n="${esc(firstName(x.full_name))}"><label>Votre message<textarea name="m" rows="3" maxlength="400" required></textarea></label><div class="row"><button class="btn alt" type="button" data-sug>💡 Proposition de l’assistant</button><button class="btn">🎁 Envoyer mes vœux</button></div></form>`}</div>`}).join('')}</div>`:'<p>Aucun anniversaire aujourd’hui parmi les membres de vos groupes.</p>'}`);
  $('#app').querySelectorAll('form[data-w]').forEach(f=>{
    let i=Math.floor(Math.random()*WISHES.length);
    f.querySelector('[data-sug]').onclick=()=>{f.m.value=WISHES[i%WISHES.length](f.dataset.n);i++};
    f.onsubmit=async e=>{e.preventDefault();const r=await db.rpc('efx_send_wish',{p_to:f.dataset.w,p_msg:f.m.value.trim()});r.error?toast(r.error.message,1):(toast('Vœux envoyés 🎉'),route())};
  });
};

// ---------- Assistant : connaissances validées, recherche web, questions sans réponse ----------
let _bk=null;
async function botKnowledge(qs){
  try{
    if(!_bk)_bk=await q(db.from('bot_knowledge').select('question,answer').limit(500));
    const tk=t=>new Set(nz(t).split(' ').filter(w=>w.length>2)),a=tk(qs);if(!a.size)return null;
    let best=null,bs=0;
    for(const k of _bk){const b=tk(k.question);if(!b.size)continue;let c=0;a.forEach(w=>{if(b.has(w))c++});const sc=c/Math.max(a.size,b.size);if(sc>bs){bs=sc;best=k}}
    return bs>=.5?best.answer:null;
  }catch(e){return null}
}
const httpOnly=u=>/^https?:\/\//i.test(u||'')?u:'#';
async function webSearch(qs){
  try{
    const r=await db.functions.invoke('efx-search',{body:{q:qs}});
    const it=(r.data&&r.data.items)||[];if(!it.length)return null;
    return `<b>Voici ce que j’ai trouvé sur le web :</b><br>${esc(it[0].snippet||it[0].title)}${it[1]?'<br><br>'+esc(it[1].snippet||''):''}<br><br><span class="small">Sources :</span><ul>${it.slice(0,5).map(x=>`<li><a href="${esc(httpOnly(x.link))}" target="_blank" rel="noopener">${esc(x.title)}</a></li>`).join('')}</ul>`;
  }catch(e){return null}
}
const _ask1=ask;
ask=async function(qs){
  try{
    if(!db||!user)return _ask1(qs);
    if(!_botInit)await botInit();
    const n=nz(qs);
    if(/^(google|cherche|recherche|search)/.test(n))return _ask1(qs);
    const local=small(n)||calc(qs)||conv(n)||dateq(n)||capital(n)||match(qs);
    if(local)return _ask1(qs);
    const k=await botKnowledge(qs);
    if(k){addMsg('u',esc(qs));addMsg('b',esc(k).replace(/\n/g,'<br>'));return}
    if(siteAnswer(find(qs),qs))return _ask1(qs);
    const u=addMsg('u',esc(qs)),el=addMsg('b','Je cherche sur le web…'),w=await webSearch(qs);
    if(w){el.innerHTML=w;return}
    u.remove();el.remove();
    db.from('bot_unanswered').insert({question:String(qs).slice(0,300)}).then(()=>{},()=>{});
    return _ask1(qs);
  }catch(e){return _ask1(qs)}
};
async function adminAssistant(){
  const[un,kn]=await Promise.all([q(db.from('bot_unanswered').select('*').order('id',{ascending:false}).limit(80)),q(db.from('bot_knowledge').select('*').order('id',{ascending:false}).limit(200))]);
  set(`${adminBack}<h2>Assistant EFX</h2><p class="small">Questions que l’assistant n’a pas su traiter (anonymes). Répondez-y : la réponse enrichit sa base et sera donnée aux prochaines personnes qui posent la même question.</p>
  <h3>Questions sans réponse (${un.length})</h3>${un.map(x=>`<form class="card" data-un="${x.id}"><b>${esc(x.question)}</b><label>Votre réponse<textarea name="a" rows="3" required></textarea></label><div class="row"><button class="btn sm">Enregistrer la réponse</button><button class="btn sm alt" type="button" data-rm="${x.id}">Ignorer</button></div></form>`).join('')||'<p>Aucune question en attente.</p>'}
  <h3 class="sep">Ajouter une connaissance</h3><form id="kb-f" class="card"><label>Question type<input name="q" required maxlength="300"></label><label>Réponse<textarea name="a" rows="3" required></textarea></label><button class="btn sm">Ajouter</button></form>
  <h3 class="sep">Connaissances (${kn.length})</h3>${kn.map(x=>`<div class="card"><b>${esc(x.question)}</b><p style="white-space:pre-line">${esc(x.answer)}</p><button class="btn sm danger" data-kd="${x.id}">Supprimer</button></div>`).join('')||'<p>Aucune.</p>'}`);
  $('#app').querySelectorAll('form[data-un]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const x=un.find(y=>String(y.id)===f.dataset.un),r=await db.from('bot_knowledge').insert({question:x.question,answer:f.a.value.trim()});if(r.error)return toast(r.error.message,1);await db.from('bot_unanswered').delete().eq('id',x.id);_bk=null;toast('Réponse enregistrée');route()});
  $('#app').querySelectorAll('[data-rm]').forEach(b=>b.onclick=async()=>{await db.from('bot_unanswered').delete().eq('id',+b.dataset.rm);route()});
  $('#kb-f').onsubmit=async e=>{e.preventDefault();const v=Object.fromEntries(new FormData(e.target)),r=await db.from('bot_knowledge').insert({question:v.q.trim(),answer:v.a.trim()});r.error?toast(r.error.message,1):(_bk=null,toast('Ajouté'),route())};
  $('#app').querySelectorAll('[data-kd]').forEach(b=>b.onclick=async()=>{await db.from('bot_knowledge').delete().eq('id',+b.dataset.kd);_bk=null;route()});
}
const _AD3=R.admin;
R.admin=async tab=>{
  if(tab==='assistant'){if(need())return;if(!admin)return set('<div class="card narrow"><h2>Accès réservé</h2></div>');return adminAssistant()}
  return _AD3(tab);
};

// ---------- Décor de Noël (20 décembre → 5 janvier) et chargeur de page ----------
(()=>{
  const d=new Date(),m=d.getMonth()+1,j=d.getDate();
  if((m===12&&j>=20)||(m===1&&j<=5)){
    document.body.classList.add('xmas');
    const C=['#e53935','#fbc02d','#43a047','#1e88e5','#fb8c00'],mk=cls=>{const w=document.createElement('div');w.className='xmas-garland '+cls;w.setAttribute('aria-hidden','true');const n=Math.ceil(innerWidth/36)+1;let h='';for(let i=0;i<n;i++)h+=`<i style="left:${i*36}px;top:${Math.round(10+7*Math.sin(i*.9))}px;--c:${C[i%5]};animation-delay:${(i%7)*.22}s"></i>`;w.innerHTML=h;document.body.appendChild(w)};
    mk('top');mk('bottom');
  }
  const L=document.getElementById('page-loader');
  if(L){
    const off=()=>setTimeout(()=>L.classList.remove('on'),250),app=document.getElementById('app');
    if(app){const mo=new MutationObserver(()=>{mo.disconnect();off()});mo.observe(app,{childList:true,subtree:true})}
    window.addEventListener('load',()=>setTimeout(off,5000));
    window.addEventListener('pageshow',e=>{if(e.persisted)L.classList.remove('on')});
  }
})();

// ---------- Démarrage ----------
const _route=route;
route=function(){window.__efxRouted=1;if(admin&&db&&!window.__delChk){window.__delChk=1;q(db.from('account_deletion_requests').select('id').eq('status','pending')).then(r=>r.length&&toast(r.length+' demande(s) de suppression de compte en attente (Tableau de bord > Suppressions)')).catch(()=>{})}return _route.apply(this,arguments)};
loadPlans().finally(()=>{if(/^#\/(abonnement|modalites)/.test(location.hash)&&window.__efxRouted)route();if(!db)route()});
setTimeout(()=>{if(!window.__efxRouted)route()},2500);
})();
