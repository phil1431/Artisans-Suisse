// =================================================================================
// SIMULATEUR.JS - Simulateur de Rénovation Globale
// =================================================================================

document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('renovation-simulator');
    if (!form) return;

    const steps = form.querySelectorAll('.form-step');
    const btnPrev = document.getElementById('btn-prev');
    const btnNext = document.getElementById('btn-next');
    const btnSubmit = document.getElementById('btn-submit');
    const progressFill = document.querySelector('.progress-fill');
    const currentStepSpan = document.getElementById('current-step');
    const resultContainer = document.getElementById('result-container');
    const btnRestart = document.getElementById('btn-restart');

    let currentStep = 1;
    const totalSteps = steps.length;

    // Fonction pour afficher une étape
    function showStep(stepNumber) {
        steps.forEach((step, index) => {
            if (index + 1 === stepNumber) {
                step.classList.add('active');
            } else {
                step.classList.remove('active');
            }
        });

        // Mise à jour de la barre de progression
        const progress = (stepNumber / totalSteps) * 100;
        progressFill.style.width = progress + '%';
        currentStepSpan.textContent = stepNumber;

        // Gestion des boutons
        btnPrev.style.display = stepNumber === 1 ? 'none' : 'inline-flex';
        btnNext.style.display = stepNumber === totalSteps ? 'none' : 'inline-flex';
        btnSubmit.style.display = stepNumber === totalSteps ? 'inline-flex' : 'none';
    }

    // Validation d'une étape
    function validateStep(stepNumber) {
        const currentStepElement = steps[stepNumber - 1];
        const inputs = currentStepElement.querySelectorAll('input[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (input.type === 'radio') {
                const radioGroup = currentStepElement.querySelectorAll(`input[name="${input.name}"]`);
                const isChecked = Array.from(radioGroup).some(radio => radio.checked);
                if (!isChecked) {
                    isValid = false;
                }
            } else if (!input.value.trim()) {
                isValid = false;
                input.style.borderColor = '#ff0000';
            } else {
                input.style.borderColor = '';
            }
        });

        return isValid;
    }

    // Bouton Suivant
    btnNext.addEventListener('click', () => {
        if (validateStep(currentStep)) {
            if (currentStep < totalSteps) {
                currentStep++;
                showStep(currentStep);
            }
        } else {
            alert('Veuillez remplir tous les champs obligatoires.');
        }
    });

    // Bouton Précédent
    btnPrev.addEventListener('click', () => {
        if (currentStep > 1) {
            currentStep--;
            showStep(currentStep);
        }
    });

    // Soumission du formulaire
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        if (!validateStep(currentStep)) {
            alert('Veuillez remplir tous les champs obligatoires.');
            return;
        }

        // Récupération des données
        const formData = new FormData(form);
        const data = {
            typeBien: formData.get('type-bien'),
            surface: parseInt(formData.get('surface')),
            anneeConstruction: formData.get('annee-construction'),
            travaux: formData.getAll('travaux'),
            canton: formData.get('canton'),
            ville: formData.get('ville'),
            nom: formData.get('nom'),
            email: formData.get('email'),
            telephone: formData.get('telephone')
        };

        console.log('Données du simulateur:', data);

        // Calcul de l'estimation
        const estimation = calculateEstimation(data);

        // Affichage des résultats
        displayResults(estimation);

        // Masquer le formulaire et afficher les résultats
        form.parentElement.style.display = 'none';
        resultContainer.style.display = 'block';
        
        // Scroll vers les résultats
        resultContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    // Fonction de calcul d'estimation basée sur la législation suisse
    function calculateEstimation(data) {
        let baseCost = 0;
        let savings = 0;
        let subventions = 0;

        // Coûts réalistes en Suisse (CHF) selon le type de travaux
        const travauxCosts = {
            'isolation': calculateIsolationCost(data.surface),
            'chauffage': calculateChauffageCost(data.surface, data.anneeConstruction),
            'climatisation': calculateClimatisationCost(data.surface),
            'solaire': calculateSolaireCost(data.surface)
        };

        // Économies annuelles estimées (CHF/an) selon normes suisses
        const travauxSavings = {
            'isolation': Math.round(data.surface * 35), // ~40-50% économies chauffage
            'chauffage': Math.round(data.surface * 25), // PAC vs fossile
            'climatisation': Math.round(data.surface * 8), // Efficacité énergétique
            'solaire': calculateSolaireSavings(data.surface) // Production électrique
        };

        // Subventions suisses (Programme Bâtiments + cantonales)
        const travauxSubventions = {
            'isolation': calculateIsolationSubvention(data.surface, data.canton),
            'chauffage': calculateChauffageSubvention(data.canton),
            'climatisation': calculateClimatisationSubvention(data.canton),
            'solaire': calculateSolaireSubvention(data.surface, data.canton)
        };

        // Calcul total
        data.travaux.forEach(travail => {
            baseCost += travauxCosts[travail] || 0;
            savings += travauxSavings[travail] || 0;
            subventions += travauxSubventions[travail] || 0;
        });

        // Majoration selon l'âge du bâtiment (plus ancien = plus de travaux)
        const ageMultiplier = getAgeMultiplier(data.anneeConstruction);
        baseCost *= ageMultiplier;

        // Bonus cantonal supplémentaire
        const cantonBonus = getCantonBonus(data.canton);
        subventions *= cantonBonus;

        return {
            cost: Math.round(baseCost),
            savings: Math.round(savings),
            subventions: Math.round(subventions)
        };
    }

    // Calcul coût isolation (CHF) - 250-350 CHF/m² en Suisse
    function calculateIsolationCost(surface) {
        const coutParM2 = 300; // Moyenne suisse
        return surface * coutParM2;
    }

    // Calcul coût chauffage/PAC (CHF) - 25'000-45'000 CHF selon surface
    function calculateChauffageCost(surface, annee) {
        let basePrice = 30000; // PAC moyenne
        if (surface > 150) basePrice = 40000;
        if (surface > 200) basePrice = 50000;
        return basePrice;
    }

    // Calcul coût climatisation (CHF) - 8'000-15'000 CHF
    function calculateClimatisationCost(surface) {
        const coutBase = 8000;
        const coutSupplementaire = Math.floor(surface / 30) * 2000;
        return coutBase + coutSupplementaire;
    }

    // Calcul coût panneaux solaires (CHF) - 18'000-35'000 CHF
    function calculateSolaireCost(surface) {
        // Estimation : 1 kWc pour 7m² de toiture
        const kWc = Math.floor(surface / 7);
        const coutParKWc = 2200; // Prix moyen en Suisse 2024
        return Math.min(kWc * coutParKWc, 40000);
    }

    // Calcul économies solaire (CHF/an)
    function calculateSolaireSavings(surface) {
        const kWc = Math.floor(surface / 7);
        const productionAnnuelle = kWc * 1000; // kWh/an en Suisse romande
        const prixElectricite = 0.25; // CHF/kWh moyenne suisse
        return Math.round(productionAnnuelle * prixElectricite);
    }

    // Subventions isolation - Programme Bâtiments Suisse
    function calculateIsolationSubvention(surface, canton) {
        // Base Programme Bâtiments : 40-80 CHF/m²
        let subventionParM2 = 60;
        
        // Bonus cantonaux
        if (canton === 'geneve') subventionParM2 = 75; // Genève généreux
        if (canton === 'vaud') subventionParM2 = 70;
        if (canton === 'zurich') subventionParM2 = 65;
        
        return Math.min(surface * subventionParM2, 25000); // Plafond
    }

    // Subventions PAC - Programme Bâtiments
    function calculateChauffageSubvention(canton) {
        let subvention = 8000; // Base confédération
        
        // Aides cantonales additionnelles
        if (canton === 'geneve') subvention = 12000; // Rénovaction Genève
        if (canton === 'vaud') subvention = 10000;
        if (canton === 'zurich') subvention = 9000;
        
        return subvention;
    }

    // Subventions climatisation (limitées en Suisse)
    function calculateClimatisationSubvention(canton) {
        // Peu de subventions pour la clim en Suisse
        let subvention = 500;
        if (canton === 'geneve') subvention = 1000;
        return subvention;
    }

    // Subventions solaire - Pronovo (Confédération)
    function calculateSolaireSubvention(surface, canton) {
        const kWc = Math.floor(surface / 7);
        let subventionPronovo = 0;
        
        // Rétribution unique Pronovo 2024
        if (kWc <= 10) {
            subventionPronovo = 1200 + (kWc * 300);
        } else {
            subventionPronovo = 4200 + ((kWc - 10) * 200);
        }
        
        // Aides cantonales additionnelles
        let subventionCantonale = 0;
        if (canton === 'geneve') subventionCantonale = kWc * 400;
        if (canton === 'vaud') subventionCantonale = kWc * 350;
        if (canton === 'zurich') subventionCantonale = kWc * 300;
        
        return Math.round(subventionPronovo + subventionCantonale);
    }

    // Multiplicateur selon âge du bâtiment
    function getAgeMultiplier(anneeConstruction) {
        const multipliers = {
            'avant-1970': 1.4, // Bâtiments anciens = plus de travaux
            '1970-1990': 1.2,
            '1990-2010': 1.05,
            'apres-2010': 1.0
        };
        return multipliers[anneeConstruction] || 1.15;
    }

    // Bonus cantonal (certains cantons plus généreux)
    function getCantonBonus(canton) {
        const bonus = {
            'geneve': 1.15, // Genève très actif dans l'énergie
            'vaud': 1.10,
            'zurich': 1.08,
            'autre': 1.0
        };
        return bonus[canton] || 1.0;
    }

    // Affichage des résultats
    function displayResults(estimation) {
        document.getElementById('estimated-cost').textContent = 
            estimation.cost.toLocaleString('fr-CH') + ' CHF';
        
        document.getElementById('estimated-savings').textContent = 
            estimation.savings.toLocaleString('fr-CH') + ' CHF/an';
        
        document.getElementById('estimated-subventions').textContent = 
            'Jusqu\'à ' + estimation.subventions.toLocaleString('fr-CH') + ' CHF';
    }

    // Bouton Nouvelle simulation
    if (btnRestart) {
        btnRestart.addEventListener('click', () => {
            form.reset();
            currentStep = 1;
            showStep(currentStep);
            form.parentElement.style.display = 'block';
            resultContainer.style.display = 'none';
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // Initialisation
    showStep(currentStep);
});
