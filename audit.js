(() => {
  'use strict';
  const root = document.getElementById('audit-visuel');
  if (!root) return;

  // Une ligne par contrôle. Le conseil sert aussi de prochaine action dans le bilan.
  const domains = [
    ['Continuité d’activité', [
      ['Avez-vous déjà restauré un fichier à partir d’une sauvegarde ?', 'Restaurez une copie dans un dossier de test. Ouvrez-la et comparez son contenu à l’original.'],
      ['Savez-vous quelles activités relancer en premier après une panne ?', 'Classez les activités par ordre de reprise avec les responsables de chaque équipe.'],
      ['Avez-vous fixé un délai de reprise pour chaque activité essentielle ?', 'Notez la durée maximale d’arrêt acceptable pour la facturation, les ventes et les autres activités clés.'],
      ['La fréquence des sauvegardes correspond-elle au volume de travail que vous pouvez perdre ?', 'Comparez l’intervalle entre deux copies au nombre de commandes ou de dossiers à ressaisir.'],
      ['Une copie de vos données reste-t-elle accessible si vos locaux deviennent inutilisables ?', 'Identifiez une sauvegarde protégée dans un autre lieu et vérifiez qui peut la récupérer.'],
      ['Une copie est-elle protégée contre toute modification depuis les postes de travail ?', 'Vérifiez avec le responsable des sauvegardes qu’une copie isolée ou verrouillée existe.'],
      ['Quelqu’un reçoit-il une alerte si la sauvegarde échoue ?', 'Consultez le dernier rapport et vérifiez le destinataire des alertes.'],
      ['Pouvez-vous joindre vos prestataires sans accéder à votre messagerie ?', 'Préparez une liste de contacts hors ligne et faites vérifier les numéros.'],
      ['Vos équipes savent-elles enregistrer une commande pendant une panne ?', 'Simulez une vente sur un support de secours puis vérifiez la ressaisie sans doublon.'],
      ['Avez-vous chronométré un exercice de reprise ?', 'Organisez une simulation sur un environnement de test et comparez le temps obtenu à votre objectif.']
    ]],
    ['Infrastructure IT', [
      ['La liste des ordinateurs et serveurs est-elle à jour ?', 'Comparez les équipements d’un bureau à votre inventaire et corrigez les écarts.'],
      ['Chaque appareil est-il attribué à une personne ou à un service ?', 'Associez le numéro d’inventaire de chaque appareil à son responsable actuel.'],
      ['Tous les systèmes utilisés reçoivent-ils encore les mises à jour de leur éditeur ?', 'Relevez les versions installées et planifiez le remplacement des systèmes en fin de support.'],
      ['Disposez-vous d’un schéma récent de votre infrastructure ?', 'Repérez les serveurs, les liens réseau et les services hébergés, puis datez le schéma.'],
      ['Les espaces de stockage sont-ils surveillés avant saturation ?', 'Consultez les seuils d’alerte et attribuez le suivi de la capacité disponible.'],
      ['Les pannes de vos services essentiels sont-elles signalées automatiquement ?', 'Vérifiez qui reçoit les alertes de disponibilité et comment il doit réagir.'],
      ['Pouvez-vous préparer un poste de remplacement avec les bons logiciels ?', 'Utilisez une liste des applications et réglages nécessaires pour chaque métier.'],
      ['Les contrats de maintenance sont-ils accessibles à l’équipe informatique ?', 'Regroupez les références, les dates de fin et les modalités de prise en charge.'],
      ['Les changements importants sont-ils documentés avant leur mise en service ?', 'Pour le dernier changement, retrouvez le responsable, la validation et le plan de retour arrière.'],
      ['Les incidents récurrents font-ils l’objet d’un suivi ?', 'Regroupez les pannes du dernier mois par cause et désignez un responsable pour la plus fréquente.']
    ]],
    ['Cybersécurité', [
      ['La protection des postes est-elle active et à jour ?', 'Comparez les appareils protégés dans la console de gestion à l’inventaire des postes.'],
      ['Les correctifs importants sont-ils appliqués dans un délai défini ?', 'Vérifiez la date du dernier déploiement et faites traiter les appareils en retard.'],
      ['Le stockage des ordinateurs portables est-il chiffré ?', 'Contrôlez le statut de chiffrement et la conservation sécurisée des clés de récupération.'],
      ['Les écrans se verrouillent-ils automatiquement en cas d’absence ?', 'Sur un poste de test, vérifiez le délai d’inactivité avant verrouillage.'],
      ['Les règles du pare-feu ont-elles un responsable identifié ?', 'Faites relire les exceptions par l’administrateur et consignez leur justification.'],
      ['Les messages suspects sont-ils filtrés avant leur arrivée en boîte de réception ?', 'Demandez à l’administrateur de vous montrer le rapport de filtrage des courriels.'],
      ['Vos équipes disposent-elles d’un canal pour signaler un incident ?', 'Affichez la procédure de signalement avec une solution de repli si la messagerie est indisponible.'],
      ['Les alertes de sécurité sont-elles examinées régulièrement ?', 'Retrouvez le dernier compte rendu de traitement et le nom de la personne de permanence.'],
      ['L’installation de logiciels est-elle encadrée ?', 'Publiez les applications autorisées et la procédure de demande pour les autres outils.'],
      ['Les terminaux mobiles professionnels perdus peuvent-ils être bloqués ?', 'Confirmez la couverture des appareils dans la console de gestion et relisez la procédure de perte.']
    ]],
    ['Sécurité physique', [
      ['L’accès au local informatique est-il réservé aux personnes autorisées ?', 'Comparez la liste des détenteurs de clés ou de badges aux autorisations actuelles.'],
      ['Les visiteurs sont-ils accompagnés dans les zones sensibles ?', 'Vérifiez la procédure d’accueil et nommez un accompagnateur à chaque visite.'],
      ['Les départs donnent-ils lieu à une restitution des clés et badges ?', 'Contrôlez la fiche de sortie du dernier collaborateur parti.'],
      ['Les armoires réseau sont-elles fermées à clé ?', 'Inspectez les baies accessibles depuis les espaces communs et identifiez le gardien des clés.'],
      ['Les équipements sensibles sont-ils protégés des fuites d’eau ?', 'Repérez les conduites proches et les appareils posés au sol avec le responsable des locaux.'],
      ['La température du local technique est-elle suivie ?', 'Consultez les relevés des heures les plus chaudes et la procédure en cas de surchauffe.'],
      ['Les documents confidentiels imprimés sont-ils récupérés immédiatement ?', 'Privilégiez la libération des impressions sensibles en présence de leur auteur.'],
      ['Les sorties de matériel sont-elles enregistrées ?', 'Inscrivez le numéro de série, la personne responsable et la date de retour prévue.']
    ]],
    ['Données', [
      ['Savez-vous où se trouvent vos dossiers clients ?', 'Recensez les emplacements utilisés, y compris les copies locales et les espaces en ligne.'],
      ['Chaque ensemble de données important a-t-il un responsable ?', 'Désignez la personne qui valide les accès, la qualité et la conservation des dossiers.'],
      ['Les informations confidentielles sont-elles identifiables ?', 'Définissez quelques niveaux de confidentialité et classez des exemples de documents.'],
      ['Les formulaires demandent-ils uniquement les données nécessaires ?', 'Associez chaque champ à un usage précis et retirez ceux qui ne servent plus.'],
      ['Les durées de conservation sont-elles définies par type de dossier ?', 'Faites valider un calendrier de conservation et les exceptions applicables.'],
      ['La suppression des dossiers arrivés à échéance est-elle contrôlée ?', 'Vérifiez avec le responsable des données comment sont validées et tracées les suppressions.'],
      ['Les transferts de fichiers sensibles passent-ils par un canal protégé ?', 'Documentez le moyen de transfert approuvé et la vérification du destinataire.'],
      ['Les données client en double sont-elles repérées ?', 'Comparez un échantillon de fiches et faites valider les règles de rapprochement.'],
      ['Pouvez-vous récupérer vos données si vous changez de fournisseur ?', 'Testez un export avec des données fictives et vérifiez que le fichier est lisible ailleurs.'],
      ['Les données sont-elles effacées avant la cession d’un appareil ?', 'Demandez une preuve d’effacement pour le dernier appareil sorti du parc.']
    ]],
    ['Collaboration', [
      ['Votre équipe sait-elle où trouver la dernière version d’un document ?', 'Choisissez un emplacement de référence et diffusez le lien au lieu de copies multiples.'],
      ['Pouvez-vous retrouver une ancienne version d’un document partagé ?', 'Sur un fichier de démonstration, consultez l’historique et ouvrez la version précédente.'],
      ['Les espaces partagés ont-ils un responsable actif ?', 'Contrôlez la liste des propriétaires des groupes et remplacez ceux qui sont partis.'],
      ['Les liens transmis à des personnes externes ont-ils une date d’expiration ?', 'Examinez les derniers partages et limitez la durée des accès temporaires.'],
      ['Une demande client peut-elle être suivie pendant l’absence du destinataire ?', 'Prévoyez une boîte partagée ou une délégation avec un remplaçant identifié.'],
      ['Les décisions prises en réunion sont-elles retrouvables ?', 'Consignez chaque décision avec son responsable et son échéance dans un espace connu.'],
      ['Les équipes savent-elles quel canal utiliser selon l’urgence ?', 'Distinguez les demandes courantes des urgences et indiquez où suivre leur traitement.'],
      ['Les espaces des projets terminés sont-ils archivés ?', 'Repérez les projets clos et faites valider leur archivage par le responsable.']
    ]],
    ['Outils numériques', [
      ['Un client peut-il effectuer sa demande depuis un téléphone ?', 'Parcourez le formulaire sur un petit écran et vérifiez les champs et le bouton final.'],
      ['Savez-vous qui reçoit les demandes de votre site web ?', 'Contrôlez le routage du formulaire et faites confirmer la réception d’un essai convenu.'],
      ['Les renouvellements du domaine et de l’hébergement sont-ils anticipés ?', 'Ajoutez les échéances et un contact de secours à votre calendrier partagé.'],
      ['Vos coordonnées en ligne sont-elles cohérentes ?', 'Comparez les informations du site, de vos profils et de vos documents commerciaux.'],
      ['Les demandes en ligne bénéficient-elles d’un délai de réponse suivi ?', 'Comparez la date de réception et celle de la première réponse pour les demandes récentes.'],
      ['Les licences payées correspondent-elles aux outils utilisés ?', 'Rapprochez la dernière facture du nombre d’utilisateurs actifs avant renouvellement.'],
      ['Avez-vous repéré les tâches qui imposent une double saisie ?', 'Suivez une commande de la demande à la facture et notez les informations recopiées.'],
      ['Mesurez-vous les résultats de vos outils numériques ?', 'Choisissez un indicateur utile, comme le délai de traitement, et comparez-le chaque mois.']
    ]],
    ['Compétences', [
      ['Les nouveaux arrivants sont-ils formés aux outils de leur poste ?', 'Préparez un parcours avec une tâche pratique à réaliser sur chaque outil essentiel.'],
      ['Une autre personne peut-elle remplacer chaque référent technique ?', 'Identifiez les tâches connues d’une seule personne et organisez un transfert de compétences.'],
      ['Votre équipe sait-elle reconnaître une demande de paiement suspecte ?', 'Revoyez un exemple fictif de changement de coordonnées bancaires et la vérification par téléphone.'],
      ['Les utilisateurs savent-ils demander de l’aide sans communiquer de mot de passe ?', 'Fournissez un exemple de demande avec l’erreur, l’heure et les données sensibles masquées.'],
      ['Les procédures de travail sont-elles à jour ?', 'Demandez à un collègue de suivre une fiche et de relever les étapes qui ont changé.'],
      ['Les besoins de formation sont-ils recensés régulièrement ?', 'Interrogez chaque équipe sur les tâches qui génèrent le plus de blocages.'],
      ['Vérifiez-vous les acquis après une formation ?', 'Proposez une tâche autonome sur des données fictives et reprenez les points mal compris.'],
      ['Les équipes connaissent-elles les règles d’utilisation de l’IA au travail ?', 'Précisez les outils autorisés, les données à exclure et la vérification humaine attendue.']
    ]],
    ['Identités et accès', [
      ['Chaque collaborateur dispose-t-il de son propre compte ?', 'Recensez les identifiants partagés et prévoyez des accès nominatifs.'],
      ['Une seconde vérification protège-t-elle les comptes administrateurs ?', 'Consultez le rapport d’activation de l’authentification multifacteur pour les comptes privilégiés.'],
      ['Les utilisateurs de la messagerie ont-ils activé la double authentification ?', 'Comparez le rapport d’inscription aux utilisateurs actifs et accompagnez les personnes restantes.'],
      ['Les droits sont-ils limités aux besoins du poste ?', 'Comparez les droits d’un utilisateur aux tâches validées par son responsable.'],
      ['Les comptes administrateurs sont-ils séparés des comptes de travail quotidien ?', 'Réservez un compte distinct aux opérations d’administration.'],
      ['Les accès sont-ils retirés dès le départ d’un collaborateur ?', 'Comparez la date d’un départ récent avec la clôture des accès aux différents outils.'],
      ['Les droits sont-ils revus lors d’un changement de fonction ?', 'Vérifiez que les autorisations du poste précédent ont bien été réexaminées.'],
      ['Les accès des prestataires sont-ils limités à la durée de leur intervention ?', 'Associez une date de fin et un responsable interne à chaque accès externe.'],
      ['La récupération d’un compte impose-t-elle de vérifier l’identité du demandeur ?', 'Relisez avec le support la procédure de réinitialisation et les preuves attendues.'],
      ['Les comptes techniques des applications ont-ils un responsable ?', 'Identifiez le service concerné, son propriétaire et la procédure de renouvellement des secrets.']
    ]],
    ['Énergie', [
      ['Connaissez-vous les appareils qui doivent rester alimentés pendant une coupure ?', 'Listez le routeur, les équipements réseau et les postes indispensables à votre activité.'],
      ['Les équipements prioritaires disposent-ils d’une alimentation de secours ?', 'Faites vérifier par le technicien quels équipements sont réellement raccordés à un onduleur.'],
      ['L’autonomie des onduleurs couvre-t-elle le délai nécessaire ?', 'Comparez le dernier rapport d’autonomie en charge à votre durée de fonctionnement cible.'],
      ['Le remplacement des batteries est-il planifié ?', 'Consignez les dates de mise en service et les contrôles préconisés par le fabricant.'],
      ['Les alertes de défaut électrique arrivent-elles à la bonne personne ?', 'Vérifiez les destinataires des alertes et le responsable prévu en dehors des heures ouvrées.'],
      ['Les serveurs peuvent-ils s’arrêter proprement avant épuisement des batteries ?', 'Demandez au technicien le compte rendu du dernier essai d’arrêt contrôlé.'],
      ['L’installation électrique fait-elle l’objet d’un contrôle professionnel ?', 'Retrouvez le dernier rapport d’un électricien qualifié et suivez ses recommandations.'],
      ['Une procédure de redémarrage après coupure est-elle disponible ?', 'Documentez avec le technicien l’ordre de remise en service et les vérifications finales.']
    ]],
    ['Connectivité', [
      ['Votre connexion est-elle suffisante aux heures de forte activité ?', 'Comparez les performances des applications le matin et pendant la période la plus chargée.'],
      ['Disposez-vous d’un accès Internet de secours ?', 'Identifiez un autre accès capable de maintenir vos services essentiels.'],
      ['Le basculement vers la connexion de secours a-t-il été testé ?', 'Consultez le résultat d’un essai planifié avec votre prestataire et notez le délai de reprise.'],
      ['Le Wi-Fi couvre-t-il les espaces de travail utilisés ?', 'Relevez les zones où les appels se coupent ou les applications décrochent.'],
      ['Les visiteurs utilisent-ils un réseau distinct de celui du personnel ?', 'Demandez à votre administrateur de confirmer l’isolation du réseau invité.'],
      ['Le Wi-Fi interne utilise-t-il un mode de protection récent ?', 'Faites vérifier le réglage WPA2 ou WPA3 de chaque point d’accès par le responsable réseau.'],
      ['Le travail à distance passe-t-il par une solution approuvée ?', 'Publiez la procédure de connexion à distance et la liste des appareils autorisés.'],
      ['Les réglages des équipements réseau sont-ils sauvegardés ?', 'Vérifiez la date de la dernière copie protégée des configurations après modification.'],
      ['Les interruptions de connexion sont-elles consignées ?', 'Notez la durée, les sites touchés et le numéro de dossier de chaque interruption.'],
      ['Votre contrat Internet répond-il aux besoins de votre activité ?', 'Comparez les délais de rétablissement annoncés et les heures de support avec vos horaires réels.']
    ]]
  ];
  const questions = domains.flatMap(([domain, items], group) =>
    items.map(([question, advice]) => ({domain, group, question, advice})));
  const labels = {yes:'Oui', no:'Non', check:'À vérifier'};
  const el = name => root.querySelector('#av-' + name);
  const answers = new Array(questions.length).fill(null);
  const buttons = [...root.querySelectorAll('[data-answer]')];
  const numbers = questions.map((item, i) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = i + 1;
    button.onclick = () => show(i, true);
    el('map').append(button);
    return button;
  });
  domains.forEach(([domain], group) => el('section').add(new Option(domain, group)));
  let current = 0;
  const answered = () => answers.filter(Boolean).length;
  const count = value => answers.filter(a => a === value).length;
  function browse(open) {
    el('browse').setAttribute('aria-expanded', String(open));
    el('map').hidden = !open;
    if (open) numbers[current].focus();
  }
  function refresh() {
    const total = answered();
    el('count').textContent = total + ' / ' + questions.length;
    el('progress').value = total;
    el('report').disabled = !total;
    numbers.forEach((b, i) => {
      const status = labels[answers[i]] || 'Sans réponse';
      b.dataset.state = answers[i] || '';
      b.setAttribute('aria-current', i === current ? 'step' : 'false');
      b.setAttribute('aria-label', (i+1) + '. ' + questions[i].question + ' ' + status);
      b.title = questions[i].domain + ' · ' + status;
    });
  }
  function show(i, focus = false) {
    current = i;
    const item = questions[i];
    el('test').hidden = false;
    el('results').hidden = true;
    browse(false);
    el('section').value = item.group;
    el('number').textContent = 'Contrôle ' + String(i+1).padStart(2,'0') + ' sur ' + questions.length;
    el('question').textContent = item.question;
    el('advice').textContent = item.advice;
    el('prev').disabled = i === 0;
    el('next').disabled = i === questions.length - 1;
    buttons.forEach(b => b.setAttribute('aria-pressed', String(answers[i] === b.dataset.answer)));
    refresh();
    if (focus) {
      el('section').focus({preventScroll:true});
      root.scrollIntoView({block:'nearest'});
    }
  }
  function report() {
    refresh();
    el('results').hidden = false;
    el('test').hidden = true;
    el('heading').textContent = answered() === questions.length ? 'Bilan des 100 contrôles' : 'Bilan intermédiaire';
    el('stats').replaceChildren();
    const lines = ['ProgiCheck — Autoévaluation déclarative', answered() + ' réponses sur ' + questions.length];
    Object.entries(labels).forEach(([key, label]) => {
      const stat = document.createElement('div');
      stat.dataset.state = key;
      const n = document.createElement('strong');
      n.textContent = count(key);
      stat.append(n, label);
      el('stats').append(stat);
      lines.push(label + ' : ' + count(key));
    });
    const list = el('list');
    list.replaceChildren();
    el('note').textContent = count('no') + count('check')
      ? 'Vos actions à mener. Sélectionnez une question pour revoir votre réponse.'
      : 'Aucune action relevée parmi vos réponses. Ce bilan repose sur vos déclarations.';
    for (const key of ['no','check','yes']) {
      questions.forEach((q, i) => {
        if (answers[i] !== key) return;
        const title = (i+1) + '. ' + q.domain + ' · ' + labels[key];
        lines.push('', title, q.question);
        if (key === 'yes') return;
        lines.push(q.advice);
        const row = document.createElement('button');
        row.type = 'button';
        const label = document.createElement('strong');
        label.textContent = title;
        row.append(label, q.advice);
        row.setAttribute('aria-label', title + ' · ' + q.question + ' ' + q.advice);
        row.onclick = () => show(i, true);
        list.append(row);
      });
    }
    el('save').onclick = () => {
      const link = document.createElement('a');
      link.href = URL.createObjectURL(new Blob(['\uFEFF' + lines.join('\r\n')], {type:'text/plain;charset=utf-8'}));
      link.download = 'ProgiCheck-bilan.txt';
      link.click();
      setTimeout(() => URL.revokeObjectURL(link.href), 30000);
    };
    el('return').textContent = answers.includes(null) ? 'Reprendre' : 'Revoir mes réponses';
    el('heading').focus({preventScroll:true});
    root.scrollIntoView({block:'nearest'});
  }
  buttons.forEach(b => b.onclick = () => {
    answers[current] = b.dataset.answer;
    const next = answers.indexOf(null, current+1);
    if (next !== -1) show(next);
    else if (answers.includes(null)) show(answers.indexOf(null));
    else report();
  });
  el('prev').onclick = () => show(current - 1);
  el('next').onclick = () => show(current + 1);
  el('section').onchange = e => {
    const group = Number(e.target.value);
    const first = questions.findIndex((q, i) => q.group === group && !answers[i]);
    show(first < 0 ? questions.findIndex(q => q.group === group) : first);
  };
  el('browse').onclick = () => browse(el('map').hidden);
  el('report').onclick = report;
  el('return').onclick = () => show(answers[current] ? Math.max(0, answers.indexOf(null)) : current, true);
  el('reset').onclick = () => {
    if (confirm('Effacer toutes les réponses de cette page et recommencer ?')) {
      answers.fill(null);
      show(0, true);
    }
  };
  show(0);
  root.hidden = false;
})();
