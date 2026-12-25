// Kitchen Tools & Roast Calculator for RecipeManagr
// Provides: Roast Calculator, Unit & Size Converter, Pan/Tin Resizer, and Kitchen Reference

const DONENESS_META = {
    'blue': {
        label: 'Blue / Extra Rare',
        short: 'Blue',
        color: '#7f1d1d',
        badgeClass: 'bg-red-950 text-red-200 border-red-800',
        pullC: 46,
        targetC: 49,
        desc: 'Seared crust, cool deep-red centre.'
    },
    'rare': {
        label: 'Rare',
        short: 'Rare',
        color: '#b91c1c',
        badgeClass: 'bg-red-900/90 text-red-100 border-red-700',
        pullC: 50,
        targetC: 54,
        desc: 'Warm red centre, very soft and juicy.'
    },
    'medium-rare': {
        label: 'Medium-Rare',
        short: 'Med-Rare',
        color: '#dc2626',
        badgeClass: 'bg-rose-800 text-rose-100 border-rose-600',
        pullC: 54,
        targetC: 58,
        desc: 'Warm pink-red centre, peak tenderness & flavour.'
    },
    'medium': {
        label: 'Medium',
        short: 'Medium',
        color: '#e11d48',
        badgeClass: 'bg-rose-600 text-white border-rose-500',
        pullC: 60,
        targetC: 63,
        desc: 'Rosy pink centre, juicy with firmer bite.'
    },
    'medium-well': {
        label: 'Medium-Well',
        short: 'Med-Well',
        color: '#d97706',
        badgeClass: 'bg-amber-700 text-amber-100 border-amber-600',
        pullC: 65,
        targetC: 68,
        desc: 'Mostly browned with just a hint of pink.'
    },
    'well-done': {
        label: 'Well Done',
        short: 'Well Done',
        color: '#92400e',
        badgeClass: 'bg-amber-900 text-amber-100 border-amber-800',
        pullC: 71,
        targetC: 74,
        desc: 'Cooked all the way through, no pink.'
    },
    'succulent': {
        label: 'Succulent (65°C)',
        short: 'Succulent',
        color: '#f43f5e',
        badgeClass: 'bg-pink-700 text-white border-pink-600',
        pullC: 62,
        targetC: 65,
        desc: 'Safe & extra juicy, slight blush after resting.'
    },
    'classic-pork': {
        label: 'Classic (71°C)',
        short: 'Classic',
        color: '#b45309',
        badgeClass: 'bg-amber-800 text-amber-100 border-amber-700',
        pullC: 68,
        targetC: 71,
        desc: 'Traditional firm, white-through roast pork.'
    },
    'pulled': {
        label: 'Slow-Cooked / Pulled',
        short: 'Pulled',
        color: '#78350f',
        badgeClass: 'bg-stone-700 text-amber-100 border-stone-600',
        pullC: 92,
        targetC: 94,
        desc: 'Collagen melted; shreddable with two forks.'
    },
    'poultry-safe': {
        label: 'Juicy & Safe (74°C)',
        short: 'Safe (74°C)',
        color: '#ca8a04',
        badgeClass: 'bg-yellow-700 text-yellow-50 border-yellow-600',
        pullC: 72,
        targetC: 74,
        desc: 'Clear juices, tender breast & cooked thighs.'
    },
    'duck-pink': {
        label: 'Rosy / Pink Breast',
        short: 'Rosy Pink',
        color: '#be123c',
        badgeClass: 'bg-rose-800 text-rose-100 border-rose-600',
        pullC: 56,
        targetC: 58,
        desc: 'Crispy rendered skin with blushing pink meat.'
    },
    'baked': {
        label: 'Golden & Set',
        short: 'Set',
        color: '#b45309',
        badgeClass: 'bg-amber-700 text-amber-50 border-amber-600',
        pullC: 85,
        targetC: 88,
        desc: 'Firm, piping hot centre and crisp golden exterior.'
    }
};

// Roast database: times in minutes, base + per500g at conventional °C
// Fan °C is automatically derived as (convC - 20) unless fanC specified
const ROAST_DATA = {
    beef: {
        name: 'Beef',
        icon: '🥩',
        defaultWeightKg: 1.5,
        minKg: 0.5,
        maxKg: 6.0,
        cuts: {
            'sirloin': {
                name: 'Sirloin / Côte de Boeuf (Boneless)',
                searMins: 20, searConvC: 220, roastConvC: 190,
                restMins: () => 30,
                doneness: {
                    'blue':        { per500: 12 },
                    'rare':        { per500: 15 },
                    'medium-rare': { per500: 17.5 },
                    'medium':      { per500: 20 },
                    'medium-well': { per500: 22.5 },
                    'well-done':   { per500: 25 }
                },
                tip: 'Pat dry and season generously with salt before browning. Rest 30 mins in a warm place loosely tented with foil.'
            },
            'rib-bone-in': {
                name: 'Rib on the Bone / Fore-rib',
                searMins: 20, searConvC: 220, roastConvC: 190,
                restMins: () => 30,
                doneness: {
                    'rare':        { per500: 15 },
                    'medium-rare': { per500: 17.5 },
                    'medium':      { per500: 20 },
                    'medium-well': { per500: 22.5 },
                    'well-done':   { per500: 25 }
                },
                tip: 'The bone insulates the meat and adds huge flavour. Stand it bone-side down as a natural roasting rack!'
            },
            'fillet': {
                name: 'Beef Fillet / Tenderloin',
                panSear: true, searMins: 0, roastConvC: 220,
                restMins: () => 15,
                doneness: {
                    'blue':        { per500: 10 },
                    'rare':        { per500: 13 },
                    'medium-rare': { per500: 15 },
                    'medium':      { per500: 17 },
                    'well-done':   { per500: 20 }
                },
                tip: 'Beef fillet should ideally be cooked rare to medium-rare to prevent it from drying out. Sear in a hot pan for 2 mins each side before roasting.'
            },
            'topside': {
                name: 'Topside / Silverside / Rump',
                searMins: 20, searConvC: 220, roastConvC: 190,
                restMins: () => 30,
                doneness: {
                    'rare':        { per500: 15 },
                    'medium-rare': { per500: 17.5 },
                    'medium':      { per500: 20 },
                    'medium-well': { per500: 22.5 },
                    'well-done':   { per500: 25 }
                },
                tip: 'Leaner cuts benefit from basting or draping with streaky bacon/beef dripping, and slicing thinly against the grain.'
            },
            'brisket': {
                name: 'Brisket / Chuck (Slow Pot Roast)',
                searMins: 0, roastConvC: 150,
                restMins: () => 25,
                doneness: {
                    'pulled': { per500: 45, extraBase: 90 }
                },
                tip: 'Cover tightly with a lid or double foil with stock/wine. Low & slow melts tough connective tissue into rich, shreddable beef.'
            }
        }
    },
    lamb: {
        name: 'Lamb',
        icon: '🍖',
        defaultWeightKg: 1.8,
        minKg: 0.6,
        maxKg: 4.5,
        cuts: {
            'leg-bone-in': {
                name: 'Leg of Lamb',
                searMins: 20, searConvC: 220, roastConvC: 180,
                restMins: () => 30,
                doneness: {
                    'rare':        { per500: 15 },
                    'medium-rare': { per500: 17.5 },
                    'medium':      { per500: 20 },
                    'well-done':   { per500: 25 }
                },
                tip: 'Stud with garlic slivers and rosemary sprigs. Lamb leg is forgiving and shines at medium (60°C) or well done (70°C).'
            },
            'shoulder-classic': {
                name: 'Shoulder of Lamb',
                searMins: 20, searConvC: 220, roastConvC: 170,
                restMins: () => 30,
                doneness: {
                    'well-done': { per500: 25 }
                },
                tip: 'Shoulder has rich marbling and cooks at a gentler 170°C (150°C Fan) so it stays tender and succulent.'
            },
            'shoulder-pulled': {
                name: 'Shoulder of Lamb (Slow-Cooked / Pulled)',
                searMins: 0, roastConvC: 150,
                restMins: () => 30,
                doneness: {
                    'pulled': { per500: 45, extraBase: 90 }
                },
                tip: 'Cover tightly with foil for the first 3 hours with a splash of stock, then uncover for the last 30 mins to crisp the fat.'
            },
            'rack': {
                name: 'Rack of Lamb',
                panSear: true, searMins: 0, roastConvC: 180,
                restMins: () => 10,
                doneness: {
                    'rare':        { per500: 20 },
                    'medium':      { per500: 30 },
                    'well-done':   { per500: 35 }
                },
                tip: 'Sear fat-side down in a hot pan for 2 mins each side first, then roast at 180°C (160°C Fan) and rest 10 mins.'
            }
        }
    },
    pork: {
        name: 'Pork',
        icon: '🥓',
        defaultWeightKg: 1.5,
        minKg: 0.4,
        maxKg: 5.0,
        cuts: {
            'loin': {
                name: 'Pork Loin (with Crackling)',
                searMins: 30, searConvC: 220, roastConvC: 180,
                restMins: () => 30,
                doneness: {
                    'classic-pork': { per500: 30 },
                    'succulent':    { per500: 25 }
                },
                tip: 'For glass-crisp crackling: score the skin deeply (not into the meat), dry uncovered in the fridge overnight, rub with oil & flaky salt.'
            },
            'shoulder': {
                name: 'Pork Shoulder (Boned & Rolled)',
                searMins: 30, searConvC: 220, roastConvC: 180,
                restMins: () => 30,
                doneness: {
                    'classic-pork': { per500: 30 },
                    'pulled':       { per500: 45, extraBase: 60 }
                },
                tip: 'Start hot at 220°C (200°C Fan) for 30 mins to blister the skin into crackling, then lower to 180°C (160°C Fan).'
            },
            'belly': {
                name: 'Pork Belly (Crispy Crackling)',
                searMins: 30, searConvC: 220, roastConvC: 180, searAtEnd: true,
                restMins: () => 30,
                doneness: {
                    'classic-pork': { per500: 30 },
                    'pulled':       { per500: 45, extraBase: 30 }
                },
                tip: 'Cook gently at 180°C (160°C Fan) first, then crank up to 220°C (200°C Fan) for the final 30 mins to puff and crisp the crackling!'
            },
            'tenderloin': {
                name: 'Pork Tenderloin / Fillet',
                searMins: 0, roastConvC: 200,
                restMins: () => 8,
                doneness: {
                    'succulent':    { per500: 15, extraBase: 8 },
                    'classic-pork': { per500: 20, extraBase: 10 }
                },
                tip: 'Very lean cut—do not overcook! Pull at 62–63°C and rest 8 minutes for tender, juicy medallions.'
            }
        }
    },
    chicken: {
        name: 'Chicken',
        icon: '🍗',
        defaultWeightKg: 1.6,
        minKg: 1.0,
        maxKg: 3.5,
        supportsStuffing: true,
        cuts: {
            'whole': {
                name: 'Whole Chicken',
                searMins: 20, searConvC: 200, roastConvC: 180,
                restMins: () => 15,
                doneness: {
                    'poultry-safe': { per500: 20 }
                },
                tip: 'Brown for 20 mins at 200°C (180°C Fan), then cook 20 mins per 500g at 180°C (160°C Fan). Thickest part of the thigh should reach at least 75°C and juices run clear.'
            },
            'crown': {
                name: 'Chicken Crown (Bone-in)',
                searMins: 0, roastConvC: 200,
                restMins: () => 15,
                doneness: {
                    'poultry-safe': { per500: 20, extraBase: 15 }
                },
                tip: 'Rub softened butter under the breast skin with lemon zest and thyme to protect the lean breast meat.'
            },
            'spatchcock': {
                name: 'Spatchcock (Butterflied) Chicken',
                searMins: 0, roastConvC: 210,
                restMins: () => 12,
                doneness: {
                    'poultry-safe': { per500: 14, extraBase: 12 }
                },
                tip: 'Flattening the bird cuts cooking time by ~30% and crisps every inch of skin simultaneously.'
            }
        }
    },
    turkey: {
        name: 'Turkey',
        icon: '🦃',
        defaultWeightKg: 4.5,
        minKg: 2.0,
        maxKg: 10.0,
        supportsStuffing: true,
        cuts: {
            'whole': {
                name: 'Whole Turkey',
                searMins: 0, roastConvC: 190, roastFanOverrideC: 180,
                restMins: () => 30, restLabel: '20–40m',
                doneness: {
                    'poultry-safe': { calcMins: (kg) => Math.round(70 + kg * 20 + (kg >= 4 ? 20 : 0)) }
                },
                tip: 'Weigh your turkey with the stuffing in. Under 4 kg: 70 mins + 20 mins per kg. 4 kg and over: +20 mins extra. Rest 20–40 mins in a warm place.'
            },
            'crown': {
                name: 'Turkey Crown (Bone-in)',
                searMins: 0, roastConvC: 190, roastFanOverrideC: 180,
                restMins: () => 20, restLabel: '15–20m',
                doneness: {
                    'poultry-safe': { calcMins: (kg) => Math.round(70 + kg * 20 + (kg >= 4 ? 20 : 0)) }
                },
                tip: 'Weigh your turkey with the stuffing in. Pull as soon as the thickest part of the breast hits 75°C and rest 15–20 mins.'
            },
            'boneless-breast': {
                name: 'Boneless Turkey Breast Joint',
                searMins: 0, roastConvC: 190, roastFanOverrideC: 180,
                restMins: () => 20,
                doneness: {
                    'poultry-safe': { per500: 20, extraBase: 20 }
                },
                tip: 'Baste every 30 minutes or drape with streaky bacon to prevent drying out.'
            }
        }
    },
    duck: {
        name: 'Duck',
        icon: '🦆',
        defaultWeightKg: 2.2,
        minKg: 1.0,
        maxKg: 4.0,
        cuts: {
            'whole-duck': {
                name: 'Whole Duck',
                searMins: 20, searConvC: 220, roastConvC: 180,
                restMins: () => 15,
                doneness: {
                    'poultry-safe': { per500: 22.5 },
                    'duck-pink':    { per500: 18 }
                },
                tip: 'Brown for 20 mins at 220°C (200°C Fan), then cook 22.5 mins per 500g at 180°C (160°C Fan). Prick skin all over so fat renders cleanly!'
            },
            'duck-crown': {
                name: 'Duck Crown / Breast Joint',
                searMins: 0, roastConvC: 200,
                restMins: () => 10,
                doneness: {
                    'duck-pink':    { per500: 15, extraBase: 15 },
                    'poultry-safe': { per500: 18, extraBase: 15 }
                },
                tip: 'Score the skin in a diamond criss-cross pattern and start in a cold pan or hot oven to render the fat cleanly.'
            }
        }
    },
    goose: {
        name: 'Goose',
        icon: '🦢',
        defaultWeightKg: 4.5,
        minKg: 3.0,
        maxKg: 7.5,
        cuts: {
            'whole-goose': {
                name: 'Whole Goose',
                searMins: 0, roastConvC: 190, roastFanOverrideC: 180,
                restMins: () => 30, restLabel: '20–40m',
                doneness: {
                    'poultry-safe': { calcMins: (kg) => Math.round(70 + kg * 20 + (kg >= 4 ? 20 : 0)) }
                },
                tip: 'Weigh your goose with the stuffing in. Spoon off rendered goose fat every 45 mins into a heatproof jar. Rest 20–40 mins before carving.'
            }
        }
    },
    venison: {
        name: 'Venison',
        icon: '🦌',
        defaultWeightKg: 1.2,
        minKg: 0.5,
        maxKg: 3.5,
        cuts: {
            'venison-haunch': {
                name: 'Venison Haunch / Leg',
                searMins: 20, searConvC: 220, roastConvC: 190,
                restMins: () => 30,
                doneness: {
                    'rare':        { per500: 15 },
                    'medium-rare': { per500: 17.5 },
                    'medium':      { per500: 20 },
                    'well-done':   { per500: 25 }
                },
                tip: 'Venison is ultra-lean. Never overcook past medium—drape with pancetta or baste with butter and juniper.'
            },
            'venison-loin': {
                name: 'Venison Loin / Saddle',
                panSear: true, searMins: 0, roastConvC: 220,
                restMins: () => 10,
                doneness: {
                    'blue':        { per500: 7,  extraBase: 4 },
                    'rare':        { per500: 9,  extraBase: 6 },
                    'medium-rare': { per500: 11, extraBase: 8 },
                    'medium':      { per500: 14, extraBase: 10 }
                },
                tip: 'Sear in hot oil & butter for 2 minutes per side, then finish briefly in the oven.'
            }
        }
    },
    plant: {
        name: 'Plant-Based',
        icon: '🌰',
        defaultWeightKg: 1.0,
        minKg: 0.4,
        maxKg: 2.5,
        cuts: {
            'nut-roast': {
                name: 'Classic Nut / Lentil Roast',
                searMins: 0, searConvC: 190, roastConvC: 190,
                restMins: () => 10,
                doneness: {
                    'baked': { per500: 15, base: 30 }
                },
                tip: 'Cover with foil for the first two-thirds of baking so the nuts don’t scorch, then uncover to crisp the top. Rest 10 mins so slices hold cleanly.'
            },
            'wellington': {
                name: 'Mushroom / Squash Wellington',
                searMins: 0, searConvC: 200, roastConvC: 200,
                restMins: () => 10,
                doneness: {
                    'baked': { per500: 12, base: 25 }
                },
                tip: 'Chill the wrapped pastry for 20 mins before baking, brush with plant milk/egg wash, and bake on a preheated tray for a crisp bottom.'
            }
        }
    }
};

const OVEN_TEMP_TABLE = [
    { gas: '¼', convC: 110, fanC: 90,  f: 225, desc: 'Very Cool / Slow' },
    { gas: '½', convC: 120, fanC: 100, f: 250, desc: 'Very Cool' },
    { gas: '1', convC: 140, fanC: 120, f: 275, desc: 'Cool / Slow Roast' },
    { gas: '2', convC: 150, fanC: 130, f: 300, desc: 'Slow' },
    { gas: '3', convC: 165, fanC: 145, f: 325, desc: 'Warm / Moderate-Low' },
    { gas: '4', convC: 180, fanC: 160, f: 350, desc: 'Moderate (Baking)' },
    { gas: '5', convC: 190, fanC: 170, f: 375, desc: 'Moderate-Hot' },
    { gas: '6', convC: 200, fanC: 180, f: 400, desc: 'Hot (Roasting)' },
    { gas: '7', convC: 220, fanC: 200, f: 425, desc: 'Very Hot (Crisp)' },
    { gas: '8', convC: 230, fanC: 210, f: 450, desc: 'Very Hot (Searing)' },
    { gas: '9', convC: 245, fanC: 225, f: 475, desc: 'Extremely Hot' }
];

const INGREDIENT_DENSITIES = [
    { id: 'ap-flour', name: 'All-Purpose / Plain Flour', gPerCupUS: 125 },
    { id: 'bread-flour', name: 'Bread Flour (Strong)', gPerCupUS: 130 },
    { id: 'wholemeal-flour', name: 'Wholemeal / Whole Wheat Flour', gPerCupUS: 128 },
    { id: 'caster-sugar', name: 'Caster / Granulated Sugar', gPerCupUS: 200 },
    { id: 'icing-sugar', name: 'Icing / Powdered Sugar', gPerCupUS: 120 },
    { id: 'brown-sugar', name: 'Brown Sugar (Packed)', gPerCupUS: 215 },
    { id: 'butter', name: 'Butter', gPerCupUS: 227 },
    { id: 'water-milk', name: 'Water / Milk', gPerCupUS: 240 },
    { id: 'oil', name: 'Vegetable / Olive Oil', gPerCupUS: 218 },
    { id: 'honey', name: 'Honey / Golden Syrup / Maple', gPerCupUS: 340 },
    { id: 'oats', name: 'Rolled Oats', gPerCupUS: 90 },
    { id: 'rice', name: 'White Rice (Uncooked)', gPerCupUS: 190 },
    { id: 'cocoa', name: 'Cocoa Powder', gPerCupUS: 100 },
    { id: 'almonds', name: 'Ground Almonds / Almond Flour', gPerCupUS: 96 },
    { id: 'nuts', name: 'Chopped Nuts (Walnuts/Pecans)', gPerCupUS: 115 },
    { id: 'cheddar', name: 'Grated Cheese (Cheddar)', gPerCupUS: 115 }
];

// State
let initialized = false;
let activeSubTab = 'roast'; // 'roast' | 'units' | 'pans' | 'reference'

const roastState = {
    meat: 'beef',
    cut: 'sirloin',
    doneness: 'medium-rare',
    weightKg: 1.5,
    weightUnit: 'kg', // 'kg' | 'lb'
    ovenMode: 'fan',  // 'fan' | 'conv' | 'f' | 'gas'
    stuffed: false,
    straightFromFridge: false,
    serveTime: '' // HH:MM or '' for "Start Now"
};

const timerState = {
    activePhase: null, // 'sear' | 'roast' | 'rest'
    remainingSec: 0,
    totalSec: 0,
    running: false,
    intervalId: null
};

// Helpers
function formatDuration(totalMinutes) {
    const mins = Math.max(0, Math.round(totalMinutes));
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    if (h === 0) return `${m}m`;
    if (m === 0) return `${h}h`;
    return `${h}h ${m}m`;
}

function formatClock(dateObj) {
    return dateObj.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
}

function cToF(c) {
    return Math.round((c * 9 / 5) + 32);
}

function nearestGasMark(convC) {
    let best = OVEN_TEMP_TABLE[0];
    let bestDiff = Infinity;
    for (const row of OVEN_TEMP_TABLE) {
        const diff = Math.abs(row.convC - convC);
        if (diff < bestDiff) {
            bestDiff = diff;
            best = row;
        }
    }
    return best.gas;
}

function formatOvenTemp(convC, mode, fanOverrideC = null) {
    const fanC = fanOverrideC !== null ? fanOverrideC : (convC - 20);
    const f = cToF(convC);
    const gas = nearestGasMark(convC);
    if (mode === 'fan') return `${fanC}°C Fan`;
    if (mode === 'conv') return `${convC}°C`;
    if (mode === 'f') return `${f}°F`;
    return `Gas ${gas}`;
}

function calculateRoastPlan() {
    const meatObj = ROAST_DATA[roastState.meat];
    const cutObj = meatObj.cuts[roastState.cut];
    const donenessRule = cutObj.doneness[roastState.doneness] || Object.values(cutObj.doneness)[0];
    const donenessKey = cutObj.doneness[roastState.doneness] ? roastState.doneness : Object.keys(cutObj.doneness)[0];
    const donenessMeta = DONENESS_META[donenessKey];

    const kg = Math.max(0.2, roastState.weightKg);
    const unitsOf500g = kg / 0.5;

    const searMins = cutObj.searMins > 0 ? cutObj.searMins : 0;
    const mainRoastMins = typeof donenessRule.calcMins === 'function'
        ? donenessRule.calcMins(kg)
        : Math.round(donenessRule.per500 * unitsOf500g + (donenessRule.extraBase || 0));

    let extraMins = 0;
    let stuffingExtra = 0;
    if (meatObj.supportsStuffing && roastState.stuffed) {
        stuffingExtra = Math.round(15 + kg * 5);
        extraMins += stuffingExtra;
    }

    let fridgeExtra = 0;
    if (roastState.straightFromFridge) {
        fridgeExtra = kg >= 2 ? 15 : 10;
        extraMins += fridgeExtra;
    }

    const finalMainRoastMins = mainRoastMins + extraMins;
    const totalOvenMins = searMins + finalMainRoastMins;
    const restMins = typeof cutObj.restMins === 'function' ? cutObj.restMins(kg) : 20;

    return {
        meatObj,
        cutObj,
        donenessKey,
        donenessMeta,
        panSear: !!cutObj.panSear,
        searAtEnd: !!cutObj.searAtEnd,
        searMins,
        searConvC: cutObj.searConvC || 220,
        mainRoastMins: finalMainRoastMins,
        roastConvC: cutObj.roastConvC,
        roastFanOverrideC: cutObj.roastFanOverrideC || null,
        totalOvenMins,
        restMins,
        restLabel: cutObj.restLabel || null,
        totalTimeMins: totalOvenMins + restMins,
        stuffingExtra,
        fridgeExtra
    };
}

function playBeep() {
    if (typeof window.playTimerSound === 'function') {
        window.playTimerSound();
        return;
    }
    try {
        const ctx = new (window.AudioContext || window.webkitAudioContext)();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'square';
        osc.frequency.setValueAtTime(1760, ctx.currentTime);
        gain.gain.setValueAtTime(0.75, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.5);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.52);
    } catch (e) { /* ignore audio errors */ }
}

function formatTimerSec(sec) {
    const h = Math.floor(sec / 3600);
    const m = Math.floor((sec % 3600) / 60);
    const s = sec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(m)}:${pad(s)}` : `${pad(m)}:${pad(s)}`;
}

function startRoastTimer(phase, minutes) {
    if (timerState.intervalId) clearInterval(timerState.intervalId);
    timerState.activePhase = phase;
    timerState.totalSec = Math.max(1, Math.round(minutes * 60));
    timerState.remainingSec = timerState.totalSec;
    timerState.running = true;

    const labels = { sear: 'Phase 1: High-Heat Sear', roast: 'Phase 2: Main Roast', rest: 'Resting & Gravy' };
    if (window.timerManager && typeof window.timerManager.start === 'function') {
        timerState.hubTimerId = window.timerManager.start({
            label: `${Math.round(minutes)}m ${phase}`,
            millis: timerState.totalSec * 1000,
            timerKey: 'roast_calc_timer',
            stepSection: 'Roast Calculator',
            stepText: labels[phase] || 'Roast timer'
        });
    }

    timerState.intervalId = setInterval(() => {
        if (!timerState.running) return;
        timerState.remainingSec -= 1;
        if (timerState.remainingSec <= 0) {
            timerState.remainingSec = 0;
            timerState.running = false;
            clearInterval(timerState.intervalId);
            timerState.intervalId = null;
            playBeep();
        }
        updateTimerDisplay();
    }, 1000);
    updateTimerDisplay();
}

function toggleRoastTimer() {
    if (!timerState.activePhase) return;
    timerState.running = !timerState.running;
    if (window.timerManager && timerState.hubTimerId) {
        if (timerState.running) window.timerManager.resume(timerState.hubTimerId);
        else window.timerManager.pause(timerState.hubTimerId);
    }
    updateTimerDisplay();
}

function stopRoastTimer() {
    if (timerState.intervalId) clearInterval(timerState.intervalId);
    timerState.intervalId = null;
    timerState.activePhase = null;
    timerState.running = false;
    timerState.remainingSec = 0;
    if (window.timerManager && timerState.hubTimerId) {
        window.timerManager.dismiss(timerState.hubTimerId);
        timerState.hubTimerId = null;
    }
    updateTimerDisplay();
}

function updateTimerDisplay() {
    const bar = document.getElementById('roast-live-timer-bar');
    if (!bar) return;
    if (!timerState.activePhase) {
        bar.classList.add('hidden');
        return;
    }
    bar.classList.remove('hidden');
    const labels = { sear: 'Phase 1: High-Heat Sear', roast: 'Phase 2: Main Roast', rest: 'Resting & Gravy' };
    const phaseEl = document.getElementById('roast-timer-phase');
    const timeEl = document.getElementById('roast-timer-clock');
    const toggleBtn = document.getElementById('roast-timer-toggle');
    if (phaseEl) phaseEl.textContent = labels[timerState.activePhase] || 'Timer';
    if (timeEl) {
        timeEl.textContent = timerState.remainingSec === 0 ? 'DONE!' : formatTimerSec(timerState.remainingSec);
    }
    if (toggleBtn) {
        toggleBtn.innerHTML = timerState.running
            ? '<i class="fas fa-pause mr-1"></i> Pause'
            : '<i class="fas fa-play mr-1"></i> Resume';
    }
}

// ==========================================
// RENDER SHELL & SUB-TABS
// ==========================================
export function initKitchenTools() {
    const root = document.getElementById('kitchen-tools-root');
    if (!root) return;
    if (initialized) {
        updateTimerDisplay();
        return;
    }
    initialized = true;

    root.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-3 md:p-4">
            <div class="flex flex-col md:flex-row md:items-center justify-between gap-3">
                <div>
                    <h2 class="app-section-title flex items-center gap-2">
                        <i class="fas fa-screwdriver-wrench text-teal-600 dark:text-teal-400"></i>
                        Kitchen Tools
                    </h2>
                    <p class="text-xs md:text-sm text-gray-500 dark:text-gray-400">Precision roast timing, unit & size conversions, baking pan scaling, and quick references.</p>
                </div>
                <div class="flex gap-1.5 overflow-x-auto no-scrollbar bg-gray-100 dark:bg-gray-900/70 p-1 rounded-xl shrink-0">
                    <button data-tool-tab="roast" class="tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-all">🍖 Roast Calculator</button>
                    <button data-tool-tab="units" class="tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-all">⚖️ Unit & Size Converter</button>
                    <button data-tool-tab="pans" class="tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-all">🍰 Pan & Tin Resizer</button>
                    <button data-tool-tab="reference" class="tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-all">📋 Temps & Sizes</button>
                </div>
            </div>
        </div>

        <div id="tool-panel-roast" class="tool-subpanel space-y-4"></div>
        <div id="tool-panel-units" class="tool-subpanel hidden space-y-4"></div>
        <div id="tool-panel-pans" class="tool-subpanel hidden space-y-4"></div>
        <div id="tool-panel-reference" class="tool-subpanel hidden space-y-4"></div>
    `;

    root.querySelectorAll('.tool-subtab').forEach(btn => {
        btn.addEventListener('click', () => switchToolSubTab(btn.dataset.toolTab));
    });

    renderRoastCalculator();
    renderUnitConverter();
    renderPanResizer();
    renderReferenceSheet();
    switchToolSubTab(activeSubTab);
}

function switchToolSubTab(tab) {
    activeSubTab = tab;
    const root = document.getElementById('kitchen-tools-root');
    if (!root) return;
    root.querySelectorAll('.tool-subtab').forEach(btn => {
        const isActive = btn.dataset.toolTab === tab;
        btn.className = isActive
            ? 'tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-bold whitespace-nowrap transition-all bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 shadow-sm'
            : 'tool-subtab px-3 py-2 rounded-lg text-xs md:text-sm font-semibold whitespace-nowrap transition-all text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200';
    });
    root.querySelectorAll('.tool-subpanel').forEach(panel => {
        panel.classList.toggle('hidden', panel.id !== `tool-panel-${tab}`);
    });
}

// ==========================================
// 1. ROAST CALCULATOR
// ==========================================
function renderRoastCalculator() {
    const container = document.getElementById('tool-panel-roast');
    if (!container) return;

    const meatButtons = Object.entries(ROAST_DATA).map(([key, m]) => {
        const active = roastState.meat === key;
        return `
            <button data-meat="${key}" class="roast-meat-btn flex flex-col items-center justify-center p-2.5 rounded-xl border transition-all text-center ${
                active
                    ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-500 text-teal-700 dark:text-teal-300 ring-2 ring-teal-500/30 shadow-sm'
                    : 'bg-gray-50 dark:bg-gray-900/40 border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-300 hover:border-teal-400'
            }">
                <span class="text-2xl mb-1">${m.icon}</span>
                <span class="text-xs font-bold leading-tight">${m.name}</span>
            </button>
        `;
    }).join('');

    const meatObj = ROAST_DATA[roastState.meat];
    const cutOptions = Object.entries(meatObj.cuts).map(([key, c]) =>
        `<option value="${key}" ${roastState.cut === key ? 'selected' : ''}>${c.name}</option>`
    ).join('');

    const cutObj = meatObj.cuts[roastState.cut];
    const donenessKeys = Object.keys(cutObj.doneness);
    if (!cutObj.doneness[roastState.doneness]) {
        roastState.doneness = donenessKeys[0];
    }

    const donenessButtons = donenessKeys.map(dk => {
        const meta = DONENESS_META[dk];
        const active = roastState.doneness === dk;
        return `
            <button data-doneness="${dk}" class="roast-doneness-btn flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                active
                    ? 'bg-teal-50 dark:bg-teal-900/30 border-teal-500 ring-2 ring-teal-500/30 shadow-sm'
                    : 'bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 hover:border-gray-400'
            }">
                <span class="w-4 h-4 rounded-full shrink-0 border border-white/40 shadow-inner" style="background-color: ${meta.color}"></span>
                <div class="min-w-0">
                    <div class="text-xs font-bold text-gray-900 dark:text-gray-100 truncate">${meta.short}</div>
                    <div class="text-[11px] text-gray-500 dark:text-gray-400">${meta.targetC}°C / ${cToF(meta.targetC)}°F</div>
                </div>
            </button>
        `;
    }).join('');

    const displayWeight = roastState.weightUnit === 'kg'
        ? Number(roastState.weightKg.toFixed(2))
        : Number((roastState.weightKg * 2.20462).toFixed(2));

    const minDisplay = roastState.weightUnit === 'kg' ? meatObj.minKg : Number((meatObj.minKg * 2.20462).toFixed(1));
    const maxDisplay = roastState.weightUnit === 'kg' ? meatObj.maxKg : Number((meatObj.maxKg * 2.20462).toFixed(1));
    const stepDisplay = roastState.weightUnit === 'kg' ? 0.1 : 0.25;

    const presets = roastState.weightUnit === 'kg'
        ? [1, 1.5, 2, 2.5, 3, 4].filter(v => v >= meatObj.minKg && v <= meatObj.maxKg)
        : [2, 3, 4, 5, 7, 10].filter(v => v >= minDisplay && v <= maxDisplay);

    const plan = calculateRoastPlan();

    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
            <!-- Left: Configuration -->
            <div class="lg:col-span-5 bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 space-y-5">
                <div>
                    <label class="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">1. Choose Meat / Roast</label>
                    <div class="grid grid-cols-3 gap-2">${meatButtons}</div>
                </div>

                <div>
                    <label for="roast-cut-select" class="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">2. Select Cut</label>
                    <select id="roast-cut-select" class="w-full px-3.5 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-teal-500">
                        ${cutOptions}
                    </select>
                </div>

                <div>
                    <div class="flex items-center justify-between mb-2">
                        <label class="text-xs font-bold uppercase tracking-wider text-gray-400">3. Weight</label>
                        <div class="inline-flex rounded-lg bg-gray-100 dark:bg-gray-700 p-0.5">
                            <button data-wunit="kg" class="roast-wunit-btn px-2.5 py-1 rounded-md text-xs font-bold ${roastState.weightUnit === 'kg' ? 'bg-white dark:bg-gray-600 text-teal-600 dark:text-teal-300 shadow-sm' : 'text-gray-500'}">kg</button>
                            <button data-wunit="lb" class="roast-wunit-btn px-2.5 py-1 rounded-md text-xs font-bold ${roastState.weightUnit === 'lb' ? 'bg-white dark:bg-gray-600 text-teal-600 dark:text-teal-300 shadow-sm' : 'text-gray-500'}">lbs</button>
                        </div>
                    </div>
                    <div class="flex items-center gap-3 mb-2">
                        <input id="roast-weight-input" type="number" min="${minDisplay}" max="${maxDisplay}" step="${stepDisplay}" value="${displayWeight}"
                            class="w-28 px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-base font-bold text-center focus:outline-none focus:ring-2 focus:ring-teal-500">
                        <span class="text-sm font-semibold text-gray-500">${roastState.weightUnit}</span>
                        <span class="text-xs text-gray-400 ml-auto">(${roastState.weightUnit === 'kg' ? `${(roastState.weightKg * 2.20462).toFixed(1)} lbs` : `${roastState.weightKg.toFixed(2)} kg`})</span>
                    </div>
                    <input id="roast-weight-slider" type="range" min="${minDisplay}" max="${maxDisplay}" step="${stepDisplay}" value="${displayWeight}" class="w-full accent-teal-600 cursor-pointer">
                    <div class="flex flex-wrap gap-1.5 mt-2">
                        ${presets.map(p => `<button data-preset="${p}" class="roast-preset-btn px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 hover:bg-teal-100 dark:hover:bg-teal-900/40 text-gray-700 dark:text-gray-300">${p} ${roastState.weightUnit}</button>`).join('')}
                    </div>
                </div>

                <div>
                    <label class="block text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">4. Rareness / Doneness</label>
                    <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">${donenessButtons}</div>
                    <p class="text-xs text-gray-500 dark:text-gray-400 mt-2 italic">${plan.donenessMeta.desc}</p>
                </div>

                <div class="pt-2 border-t border-gray-100 dark:border-gray-700 space-y-3">
                    <div class="flex items-center justify-between gap-2">
                        <label for="roast-oven-mode" class="text-xs font-bold uppercase tracking-wider text-gray-400">Oven Display</label>
                        <select id="roast-oven-mode" class="px-3 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-xs font-semibold">
                            <option value="fan" ${roastState.ovenMode === 'fan' ? 'selected' : ''}>Fan / Convection (°C)</option>
                            <option value="conv" ${roastState.ovenMode === 'conv' ? 'selected' : ''}>Conventional (°C)</option>
                            <option value="f" ${roastState.ovenMode === 'f' ? 'selected' : ''}>Fahrenheit (°F)</option>
                            <option value="gas" ${roastState.ovenMode === 'gas' ? 'selected' : ''}>Gas Mark</option>
                        </select>
                    </div>

                    <div class="flex flex-col gap-2">
                        ${meatObj.supportsStuffing ? `
                        <label class="flex items-center gap-2.5 cursor-pointer text-sm">
                            <input id="roast-stuffed-check" type="checkbox" ${roastState.stuffed ? 'checked' : ''} class="rounded text-teal-600 focus:ring-teal-500">
                            <span>Cavity is <strong>stuffed</strong> <span class="text-xs text-gray-400">(adds extra time)</span></span>
                        </label>` : ''}
                        <label class="flex items-center gap-2.5 cursor-pointer text-sm">
                            <input id="roast-fridge-check" type="checkbox" ${roastState.straightFromFridge ? 'checked' : ''} class="rounded text-teal-600 focus:ring-teal-500">
                            <span>Straight from fridge <span class="text-xs text-gray-400">(not tempered 1 hr)</span></span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Right: Results, Timers & Reverse Timeline -->
            <div class="lg:col-span-7 space-y-4">
                <!-- Live Timer Bar -->
                <div id="roast-live-timer-bar" class="hidden bg-teal-600 text-white rounded-2xl p-3.5 shadow-md flex items-center justify-between gap-3">
                    <div class="flex items-center gap-3">
                        <div class="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center text-lg">
                            <i class="fas fa-stopwatch"></i>
                        </div>
                        <div>
                            <div id="roast-timer-phase" class="text-xs font-bold uppercase tracking-wider text-teal-100">Timer</div>
                            <div id="roast-timer-clock" class="text-2xl font-extrabold font-mono leading-none">00:00</div>
                        </div>
                    </div>
                    <div class="flex items-center gap-2">
                        <button id="roast-timer-toggle" class="px-3 py-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-xs font-bold"></button>
                        <button id="roast-timer-stop" class="px-3 py-1.5 rounded-lg bg-black/20 hover:bg-black/30 text-xs font-bold"><i class="fas fa-times"></i></button>
                    </div>
                </div>

                <!-- Hero Summary -->
                <div class="bg-gradient-to-br from-teal-600 to-emerald-700 text-white rounded-2xl p-5 shadow-md">
                    <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div>
                            <span class="text-xs font-bold uppercase tracking-wider text-teal-100">${plan.meatObj.icon} ${plan.cutObj.name}</span>
                            <h3 class="text-2xl md:text-3xl font-extrabold mt-0.5">${formatDuration(plan.totalOvenMins)} <span class="text-base font-medium text-teal-100">in oven</span></h3>
                        </div>
                        <span class="px-3 py-1 rounded-full text-xs font-bold border ${plan.donenessMeta.badgeClass}">${plan.donenessMeta.label}</span>
                    </div>

                    <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mt-4">
                        <div class="bg-white/15 backdrop-blur-sm rounded-xl p-2.5">
                            <div class="text-[11px] uppercase tracking-wider text-teal-100">Oven Temp</div>
                            <div class="text-base font-extrabold">${formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC)}</div>
                            <div class="text-[11px] text-teal-100/80">${plan.roastFanOverrideC ?? (plan.roastConvC - 20)}°C Fan / ${cToF(plan.roastConvC)}°F / Gas ${nearestGasMark(plan.roastConvC)}</div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm rounded-xl p-2.5">
                            <div class="text-[11px] uppercase tracking-wider text-teal-100">Resting Time</div>
                            <div class="text-base font-extrabold">${plan.restLabel || formatDuration(plan.restMins)}</div>
                            <div class="text-[11px] text-teal-100/80">Total: ${formatDuration(plan.totalTimeMins)}</div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm rounded-xl p-2.5">
                            <div class="text-[11px] uppercase tracking-wider text-teal-100">Pull at Core</div>
                            <div class="text-base font-extrabold">${plan.donenessMeta.pullC}°C <span class="text-xs font-normal">/ ${cToF(plan.donenessMeta.pullC)}°F</span></div>
                            <div class="text-[11px] text-teal-100/80">Rises while resting</div>
                        </div>
                        <div class="bg-white/15 backdrop-blur-sm rounded-xl p-2.5">
                            <div class="text-[11px] uppercase tracking-wider text-teal-100">Final Target</div>
                            <div class="text-base font-extrabold">${plan.donenessMeta.targetC}°C <span class="text-xs font-normal">/ ${cToF(plan.donenessMeta.targetC)}°F</span></div>
                            <div class="text-[11px] text-teal-100/80">After ${plan.restMins}m rest</div>
                        </div>
                    </div>
                </div>

                <!-- Phase Breakdown with Start Timer buttons -->
                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                    <h4 class="text-xs font-bold uppercase tracking-wider text-gray-400 mb-3">Cooking Phases</h4>
                    <div class="grid grid-cols-1 sm:grid-cols-${(plan.searMins > 0 || plan.panSear) ? '3' : '2'} gap-3">
                        ${(() => {
                            const searCard = plan.panSear ? `
                                <div class="p-3 rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/50 flex flex-col justify-between">
                                    <div>
                                        <div class="text-xs font-bold text-orange-700 dark:text-orange-300 uppercase">Phase 1 · Pan Sear</div>
                                        <div class="text-lg font-extrabold text-gray-900 dark:text-white mt-0.5">2 mins each side</div>
                                        <div class="text-xs text-gray-600 dark:text-gray-300">in a hot frying pan</div>
                                    </div>
                                    <button data-timer-phase="sear" data-timer-mins="4" class="roast-start-timer-btn mt-3 w-full py-1.5 px-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold"><i class="fas fa-play mr-1"></i> Start 4m Sear Timer</button>
                                </div>` : (plan.searMins > 0 ? `
                                <div class="p-3 rounded-xl bg-orange-50 dark:bg-orange-900/20 border border-orange-200 dark:border-orange-800/50 flex flex-col justify-between">
                                    <div>
                                        <div class="text-xs font-bold text-orange-700 dark:text-orange-300 uppercase">${plan.searAtEnd ? 'Phase 2 · Then Brown' : 'Phase 1 · First Brown'}</div>
                                        <div class="text-lg font-extrabold text-gray-900 dark:text-white mt-0.5">${formatDuration(plan.searMins)}</div>
                                        <div class="text-xs text-gray-600 dark:text-gray-300">at <strong>${formatOvenTemp(plan.searConvC, roastState.ovenMode)}</strong></div>
                                    </div>
                                    <button data-timer-phase="sear" data-timer-mins="${plan.searMins}" class="roast-start-timer-btn mt-3 w-full py-1.5 px-2.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold"><i class="fas fa-play mr-1"></i> Start ${plan.searMins}m Timer</button>
                                </div>` : '');

                            const roastLabel = plan.searAtEnd
                                ? 'Phase 1 · First Cook'
                                : ((plan.searMins > 0 || plan.panSear) ? 'Phase 2 · Then Cook' : 'Phase 1 · First Cook');
                            const cookCard = `
                                <div class="p-3 rounded-xl bg-teal-50 dark:bg-teal-900/20 border border-teal-200 dark:border-teal-800/50 flex flex-col justify-between">
                                    <div>
                                        <div class="text-xs font-bold text-teal-700 dark:text-teal-300 uppercase">${roastLabel}</div>
                                        <div class="text-lg font-extrabold text-gray-900 dark:text-white mt-0.5">${formatDuration(plan.mainRoastMins)}</div>
                                        <div class="text-xs text-gray-600 dark:text-gray-300">at <strong>${formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC)}</strong></div>
                                    </div>
                                    <button data-timer-phase="roast" data-timer-mins="${plan.mainRoastMins}" class="roast-start-timer-btn mt-3 w-full py-1.5 px-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold"><i class="fas fa-play mr-1"></i> Start ${formatDuration(plan.mainRoastMins)} Timer</button>
                                </div>`;

                            const restCard = `
                                <div class="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800/50 flex flex-col justify-between">
                                    <div>
                                        <div class="text-xs font-bold text-indigo-700 dark:text-indigo-300 uppercase">${(plan.searMins > 0 || plan.panSear) ? 'Phase 3' : 'Phase 2'} · Then Rest</div>
                                        <div class="text-lg font-extrabold text-gray-900 dark:text-white mt-0.5">${plan.restLabel || formatDuration(plan.restMins)}</div>
                                        <div class="text-xs text-gray-600 dark:text-gray-300">In a warm place</div>
                                    </div>
                                    <button data-timer-phase="rest" data-timer-mins="${plan.restMins}" class="roast-start-timer-btn mt-3 w-full py-1.5 px-2.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold"><i class="fas fa-play mr-1"></i> Start ${plan.restMins}m Rest</button>
                                </div>`;

                            return plan.searAtEnd
                                ? `${cookCard}${searCard}${restCard}`
                                : `${searCard}${cookCard}${restCard}`;
                        })()}
                    </div>
                </div>

                <!-- Reverse Dinner Timeline -->
                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                    <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                        <div>
                            <h4 class="text-sm font-bold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                                <i class="fas fa-clock text-teal-600"></i> Dinner Timeline Planner
                            </h4>
                            <p class="text-xs text-gray-500 dark:text-gray-400">Set when you want to eat, or plan from right now.</p>
                        </div>
                        <div class="flex items-center gap-2">
                            <input id="roast-serve-time" type="time" value="${roastState.serveTime}" class="px-2.5 py-1.5 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-xs font-bold">
                            <button id="roast-start-now-btn" class="px-2.5 py-1.5 rounded-lg bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 text-xs font-bold">Start Now</button>
                        </div>
                    </div>
                    <div id="roast-timeline-list" class="space-y-2 text-sm"></div>
                </div>

                <!-- Chef's Tip -->
                <div class="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800/60 rounded-2xl p-4 flex items-start gap-3">
                    <i class="fas fa-lightbulb text-amber-500 text-lg mt-0.5"></i>
                    <div class="text-xs md:text-sm text-amber-900 dark:text-amber-200">
                        <span class="font-bold">Pro Tip:</span> ${plan.cutObj.tip}
                    </div>
                </div>
            </div>
        </div>
    `;

    renderRoastTimeline(plan);
    updateTimerDisplay();

    // Wire events
    container.querySelectorAll('.roast-meat-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            roastState.meat = btn.dataset.meat;
            const m = ROAST_DATA[roastState.meat];
            roastState.cut = Object.keys(m.cuts)[0];
            roastState.weightKg = m.defaultWeightKg;
            roastState.stuffed = false;
            renderRoastCalculator();
        });
    });

    document.getElementById('roast-cut-select')?.addEventListener('change', (e) => {
        roastState.cut = e.target.value;
        renderRoastCalculator();
    });

    container.querySelectorAll('.roast-doneness-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            roastState.doneness = btn.dataset.doneness;
            renderRoastCalculator();
        });
    });

    container.querySelectorAll('.roast-wunit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            roastState.weightUnit = btn.dataset.wunit;
            renderRoastCalculator();
        });
    });

    const syncWeight = (val) => {
        const num = parseFloat(val);
        if (isNaN(num) || num <= 0) return;
        roastState.weightKg = roastState.weightUnit === 'kg' ? num : num / 2.20462;
        renderRoastCalculator();
    };

    document.getElementById('roast-weight-input')?.addEventListener('change', (e) => syncWeight(e.target.value));
    document.getElementById('roast-weight-slider')?.addEventListener('input', (e) => {
        const num = parseFloat(e.target.value);
        if (isNaN(num)) return;
        roastState.weightKg = roastState.weightUnit === 'kg' ? num : num / 2.20462;
        const inp = document.getElementById('roast-weight-input');
        if (inp) inp.value = num;
    });
    document.getElementById('roast-weight-slider')?.addEventListener('change', (e) => syncWeight(e.target.value));

    container.querySelectorAll('.roast-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => syncWeight(btn.dataset.preset));
    });

    document.getElementById('roast-oven-mode')?.addEventListener('change', (e) => {
        roastState.ovenMode = e.target.value;
        renderRoastCalculator();
    });

    document.getElementById('roast-stuffed-check')?.addEventListener('change', (e) => {
        roastState.stuffed = e.target.checked;
        renderRoastCalculator();
    });

    document.getElementById('roast-fridge-check')?.addEventListener('change', (e) => {
        roastState.straightFromFridge = e.target.checked;
        renderRoastCalculator();
    });

    document.getElementById('roast-serve-time')?.addEventListener('change', (e) => {
        roastState.serveTime = e.target.value;
        renderRoastTimeline(calculateRoastPlan());
    });

    document.getElementById('roast-start-now-btn')?.addEventListener('click', () => {
        roastState.serveTime = '';
        const inp = document.getElementById('roast-serve-time');
        if (inp) inp.value = '';
        renderRoastTimeline(calculateRoastPlan());
    });

    container.querySelectorAll('.roast-start-timer-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            startRoastTimer(btn.dataset.timerPhase, parseFloat(btn.dataset.timerMins));
        });
    });

    document.getElementById('roast-timer-toggle')?.addEventListener('click', toggleRoastTimer);
    document.getElementById('roast-timer-stop')?.addEventListener('click', stopRoastTimer);
}

function renderRoastTimeline(plan) {
    const listEl = document.getElementById('roast-timeline-list');
    if (!listEl) return;

    let ovenInDate;
    if (roastState.serveTime) {
        const [hh, mm] = roastState.serveTime.split(':').map(Number);
        const serveDate = new Date();
        serveDate.setHours(hh, mm, 0, 0);
        ovenInDate = new Date(serveDate.getTime() - plan.totalTimeMins * 60000);
    } else {
        ovenInDate = new Date(Date.now() + 15 * 60000); // 15 mins from now (preheat)
    }

    const addMins = (d, m) => new Date(d.getTime() + m * 60000);
    const steps = [];

    if (!roastState.straightFromFridge) {
        steps.push({ time: addMins(ovenInDate, -60), icon: '🧊', text: 'Take meat out of the fridge to come to room temperature' });
    }
    const firstOvenTemp = (plan.searMins > 0 && !plan.searAtEnd)
        ? formatOvenTemp(plan.searConvC, roastState.ovenMode)
        : formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC);
    steps.push({ time: addMins(ovenInDate, -15), icon: '🔥', text: `Preheat oven to ${firstOvenTemp}` });

    if (plan.panSear) {
        steps.push({ time: addMins(ovenInDate, -5), icon: '🍳', text: 'Sear in a hot pan for 2 mins each side' });
        steps.push({ time: ovenInDate, icon: '🥩', text: `Put roast in oven (${formatDuration(plan.mainRoastMins)} at ${formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC)})`, highlight: true });
    } else if (plan.searAtEnd && plan.searMins > 0) {
        steps.push({ time: ovenInDate, icon: '🥩', text: `Put roast in oven (${formatDuration(plan.mainRoastMins)} at ${formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC)})`, highlight: true });
        steps.push({ time: addMins(ovenInDate, plan.mainRoastMins), icon: '🌡️', text: `Turn oven up to ${formatOvenTemp(plan.searConvC, roastState.ovenMode)} for ${formatDuration(plan.searMins)} to brown/crisp` });
    } else {
        steps.push({ time: ovenInDate, icon: '🥩', text: `Put roast in oven (${plan.searMins > 0 ? `${formatDuration(plan.searMins)} browning` : `${formatDuration(plan.mainRoastMins)} roast`})`, highlight: true });
        if (plan.searMins > 0) {
            steps.push({ time: addMins(ovenInDate, plan.searMins), icon: '🌡️', text: `Turn oven down to ${formatOvenTemp(plan.roastConvC, roastState.ovenMode, plan.roastFanOverrideC)} for ${formatDuration(plan.mainRoastMins)}` });
        }
    }

    const serveDate = addMins(ovenInDate, plan.totalTimeMins);
    if (plan.totalTimeMins >= 60) {
        steps.push({ time: addMins(serveDate, -50), icon: '🥔', text: 'Put roast potatoes in the oven (approx. 50 mins before serving)' });
    }

    const ovenOutDate = addMins(ovenInDate, plan.totalOvenMins);
    steps.push({ time: ovenOutDate, icon: '⏸️', text: `Remove from oven (core ~${plan.donenessMeta.pullC}°C), tent loosely with foil & rest ${formatDuration(plan.restMins)}. Great window to make gravy!` });
    steps.push({ time: serveDate, icon: '🍽️', text: 'Carve & serve!', highlight: true });

    // Sort chronologically
    steps.sort((a, b) => a.time - b.time);

    listEl.innerHTML = steps.map(s => `
        <div class="flex items-center gap-3 p-2 rounded-xl ${s.highlight ? 'bg-teal-50 dark:bg-teal-900/25 border border-teal-200 dark:border-teal-800/50' : 'bg-gray-50 dark:bg-gray-900/40'}">
            <span class="font-mono text-xs font-extrabold px-2 py-1 rounded-lg bg-white dark:bg-gray-800 text-teal-700 dark:text-teal-300 shadow-sm shrink-0">${formatClock(s.time)}</span>
            <span class="text-base shrink-0">${s.icon}</span>
            <span class="text-xs md:text-sm text-gray-800 dark:text-gray-200 ${s.highlight ? 'font-bold' : ''}">${s.text}</span>
        </div>
    `).join('');
}

// ==========================================
// 2. UNIT & SIZE CONVERTER
// ==========================================
const UNIT_GROUPS = {
    weight: {
        label: 'Weight',
        units: {
            g: { name: 'Grams (g)', toBase: 1 },
            kg: { name: 'Kilograms (kg)', toBase: 1000 },
            oz: { name: 'Ounces (oz)', toBase: 28.34952 },
            lb: { name: 'Pounds (lb)', toBase: 453.59237 },
            mg: { name: 'Milligrams (mg)', toBase: 0.001 }
        }
    },
    volume: {
        label: 'Volume & Cups',
        units: {
            ml: { name: 'Milliliters (ml)', toBase: 1 },
            l: { name: 'Liters (L)', toBase: 1000 },
            tsp: { name: 'Teaspoon (5ml)', toBase: 5 },
            tbsp: { name: 'Tablespoon US/UK (15ml)', toBase: 15 },
            tbsp_au: { name: 'Tablespoon AU (20ml)', toBase: 20 },
            floz_us: { name: 'Fluid Oz (US 29.57ml)', toBase: 29.5735 },
            floz_uk: { name: 'Fluid Oz (UK 28.41ml)', toBase: 28.4131 },
            cup_us: { name: 'Cup (US 240ml)', toBase: 240 },
            cup_metric: { name: 'Cup (Metric 250ml)', toBase: 250 },
            cup_uk: { name: 'Cup (UK Imperial 284ml)', toBase: 284.131 },
            pint_us: { name: 'Pint (US 473ml)', toBase: 473.176 },
            pint_uk: { name: 'Pint (UK 568ml)', toBase: 568.261 },
            quart_us: { name: 'Quart (US 946ml)', toBase: 946.353 },
            gal_us: { name: 'Gallon (US 3.785L)', toBase: 3785.41 }
        }
    },
    length: {
        label: 'Length / Pan Size',
        units: {
            cm: { name: 'Centimeters (cm)', toBase: 1 },
            mm: { name: 'Millimeters (mm)', toBase: 0.1 },
            in: { name: 'Inches (in)', toBase: 2.54 },
            ft: { name: 'Feet (ft)', toBase: 30.48 }
        }
    }
};

function renderUnitConverter() {
    const container = document.getElementById('tool-panel-units');
    if (!container) return;

    const ingOptions = INGREDIENT_DENSITIES.map(ing =>
        `<option value="${ing.id}">${ing.name} (${ing.gPerCupUS}g / US cup)</option>`
    ).join('');

    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <!-- General Unit Converter -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 space-y-4">
                <div class="flex items-center justify-between">
                    <h3 class="text-base font-bold flex items-center gap-2"><i class="fas fa-exchange-alt text-teal-600"></i> General Unit Converter</h3>
                    <div class="flex gap-1 bg-gray-100 dark:bg-gray-900 p-1 rounded-lg">
                        <button data-ugroup="weight" class="unit-group-btn px-2.5 py-1 rounded-md text-xs font-bold bg-white dark:bg-gray-700 text-teal-600 shadow-sm">Weight</button>
                        <button data-ugroup="volume" class="unit-group-btn px-2.5 py-1 rounded-md text-xs font-bold text-gray-500">Volume</button>
                        <button data-ugroup="length" class="unit-group-btn px-2.5 py-1 rounded-md text-xs font-bold text-gray-500">Length</button>
                    </div>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">From</label>
                        <input id="uc-from-val" type="number" value="250" step="any" class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-lg font-bold mb-2">
                        <select id="uc-from-unit" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm font-semibold"></select>
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">To</label>
                        <input id="uc-to-val" type="number" step="any" class="w-full px-3 py-2.5 rounded-xl border border-teal-400 dark:border-teal-600 bg-teal-50/50 dark:bg-teal-900/20 text-lg font-bold mb-2 text-teal-700 dark:text-teal-300">
                        <select id="uc-to-unit" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm font-semibold"></select>
                    </div>
                </div>

                <div id="uc-all-equivalents" class="grid grid-cols-2 sm:grid-cols-3 gap-2 pt-2 border-t border-gray-100 dark:border-gray-700"></div>
            </div>

            <!-- Temperature Converter -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 space-y-4">
                <h3 class="text-base font-bold flex items-center gap-2"><i class="fas fa-temperature-high text-orange-500"></i> Oven & Temperature Converter</h3>
                <div class="grid grid-cols-2 gap-3">
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Conventional (°C)</label>
                        <input id="tc-conv" type="number" value="180" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-base font-bold">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Fan / Convection (°C)</label>
                        <input id="tc-fan" type="number" value="160" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-base font-bold">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Fahrenheit (°F)</label>
                        <input id="tc-f" type="number" value="356" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-base font-bold">
                    </div>
                    <div>
                        <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Nearest Gas Mark</label>
                        <div id="tc-gas" class="w-full px-3 py-2 rounded-xl border border-orange-200 dark:border-orange-800 bg-orange-50 dark:bg-orange-900/20 text-base font-extrabold text-orange-700 dark:text-orange-300">Gas 4</div>
                    </div>
                </div>
                <div class="flex flex-wrap gap-1.5">
                    ${[140, 160, 180, 190, 200, 220, 240].map(c => `<button data-tempc="${c}" class="tc-preset-btn px-2.5 py-1 rounded-full text-xs font-semibold bg-gray-100 dark:bg-gray-700 hover:bg-orange-100 dark:hover:bg-orange-900/40">${c}°C / ${c-20}°C Fan</button>`).join('')}
                </div>
            </div>
        </div>

        <!-- Ingredient-Specific Weight <-> Volume -->
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 space-y-4">
            <div>
                <h3 class="text-base font-bold flex items-center gap-2"><i class="fas fa-scale-balanced text-teal-600"></i> Ingredient Weight ↔ Volume Converter</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400">1 cup of flour weighs 125g, while 1 cup of honey weighs 340g. Pick an ingredient for exact baking conversions.</p>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div class="md:col-span-2">
                    <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Ingredient</label>
                    <select id="ing-conv-select" class="w-full px-3 py-2.5 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm font-semibold">${ingOptions}</select>
                </div>
                <div>
                    <label class="block text-xs font-bold text-gray-400 uppercase mb-1">Amount (Grams or US Cups)</label>
                    <div class="flex gap-2">
                        <input id="ing-conv-val" type="number" value="1" step="any" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-base font-bold">
                        <select id="ing-conv-unit" class="px-2.5 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-xs font-bold">
                            <option value="cup_us">US Cups</option>
                            <option value="cup_metric">Metric Cups</option>
                            <option value="g">Grams (g)</option>
                            <option value="oz">Ounces (oz)</option>
                            <option value="tbsp">Tbsp</option>
                        </select>
                    </div>
                </div>
            </div>
            <div id="ing-conv-results" class="grid grid-cols-2 sm:grid-cols-5 gap-2.5"></div>
        </div>
    `;

    let currentGroup = 'weight';
    const fromValEl = document.getElementById('uc-from-val');
    const toValEl = document.getElementById('uc-to-val');
    const fromUnitEl = document.getElementById('uc-from-unit');
    const toUnitEl = document.getElementById('uc-to-unit');
    const eqEl = document.getElementById('uc-all-equivalents');

    const populateGroup = (groupKey) => {
        currentGroup = groupKey;
        const units = UNIT_GROUPS[groupKey].units;
        const keys = Object.keys(units);
        fromUnitEl.innerHTML = keys.map(k => `<option value="${k}">${units[k].name}</option>`).join('');
        toUnitEl.innerHTML = keys.map(k => `<option value="${k}">${units[k].name}</option>`).join('');
        if (groupKey === 'weight') { fromUnitEl.value = 'g'; toUnitEl.value = 'oz'; }
        if (groupKey === 'volume') { fromUnitEl.value = 'cup_us'; toUnitEl.value = 'ml'; fromValEl.value = 1; }
        if (groupKey === 'length') { fromUnitEl.value = 'in'; toUnitEl.value = 'cm'; fromValEl.value = 8; }
        recalcGeneral('from');
    };

    const fmtNum = (n) => {
        if (Math.abs(n) >= 100) return Number(n.toFixed(1));
        if (Math.abs(n) >= 1) return Number(n.toFixed(2));
        return Number(n.toFixed(3));
    };

    const recalcGeneral = (dir = 'from') => {
        const units = UNIT_GROUPS[currentGroup].units;
        const fUnit = units[fromUnitEl.value];
        const tUnit = units[toUnitEl.value];
        if (!fUnit || !tUnit) return;

        let baseVal;
        if (dir === 'from') {
            const v = parseFloat(fromValEl.value) || 0;
            baseVal = v * fUnit.toBase;
            toValEl.value = fmtNum(baseVal / tUnit.toBase);
        } else {
            const v = parseFloat(toValEl.value) || 0;
            baseVal = v * tUnit.toBase;
            fromValEl.value = fmtNum(baseVal / fUnit.toBase);
        }

        eqEl.innerHTML = Object.entries(units).map(([k, u]) => `
            <div class="p-2 rounded-xl bg-gray-50 dark:bg-gray-900/50 border border-gray-100 dark:border-gray-700">
                <div class="text-[11px] text-gray-400 truncate">${u.name}</div>
                <div class="text-sm font-extrabold text-gray-800 dark:text-gray-200">${fmtNum(baseVal / u.toBase)}</div>
            </div>
        `).join('');
    };

    container.querySelectorAll('.unit-group-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            container.querySelectorAll('.unit-group-btn').forEach(b => {
                b.className = b === btn
                    ? 'unit-group-btn px-2.5 py-1 rounded-md text-xs font-bold bg-white dark:bg-gray-700 text-teal-600 shadow-sm'
                    : 'unit-group-btn px-2.5 py-1 rounded-md text-xs font-bold text-gray-500';
            });
            populateGroup(btn.dataset.ugroup);
        });
    });

    fromValEl.addEventListener('input', () => recalcGeneral('from'));
    fromUnitEl.addEventListener('change', () => recalcGeneral('from'));
    toValEl.addEventListener('input', () => recalcGeneral('to'));
    toUnitEl.addEventListener('change', () => recalcGeneral('from'));
    populateGroup('weight');

    // Temperature converter
    const tcConv = document.getElementById('tc-conv');
    const tcFan = document.getElementById('tc-fan');
    const tcF = document.getElementById('tc-f');
    const tcGas = document.getElementById('tc-gas');

    const updateTempsFromConv = (c) => {
        if (isNaN(c)) return;
        tcConv.value = Math.round(c);
        tcFan.value = Math.round(c - 20);
        tcF.value = cToF(c);
        tcGas.textContent = `Gas ${nearestGasMark(c)}`;
    };
    tcConv.addEventListener('input', (e) => updateTempsFromConv(parseFloat(e.target.value)));
    tcFan.addEventListener('input', (e) => updateTempsFromConv(parseFloat(e.target.value) + 20));
    tcF.addEventListener('input', (e) => updateTempsFromConv((parseFloat(e.target.value) - 32) * 5 / 9));
    container.querySelectorAll('.tc-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => updateTempsFromConv(parseFloat(btn.dataset.tempc)));
    });

    // Ingredient converter
    const ingSelect = document.getElementById('ing-conv-select');
    const ingVal = document.getElementById('ing-conv-val');
    const ingUnit = document.getElementById('ing-conv-unit');
    const ingResults = document.getElementById('ing-conv-results');

    const recalcIng = () => {
        const ing = INGREDIENT_DENSITIES.find(i => i.id === ingSelect.value) || INGREDIENT_DENSITIES[0];
        const val = parseFloat(ingVal.value) || 0;
        const unit = ingUnit.value;

        let grams = 0;
        if (unit === 'g') grams = val;
        else if (unit === 'oz') grams = val * 28.34952;
        else if (unit === 'cup_us') grams = val * ing.gPerCupUS;
        else if (unit === 'cup_metric') grams = val * (ing.gPerCupUS * (250 / 240));
        else if (unit === 'tbsp') grams = val * (ing.gPerCupUS / 16);

        const cupsUS = grams / ing.gPerCupUS;
        const cupsMetric = grams / (ing.gPerCupUS * (250 / 240));
        const oz = grams / 28.34952;
        const tbsp = cupsUS * 16;

        const cards = [
            { label: 'Grams', val: `${Math.round(grams)} g` },
            { label: 'Ounces', val: `${oz.toFixed(1)} oz` },
            { label: 'US Cups (240ml)', val: `${cupsUS.toFixed(2)}` },
            { label: 'Metric Cups (250ml)', val: `${cupsMetric.toFixed(2)}` },
            { label: 'Tablespoons', val: `${tbsp.toFixed(1)} tbsp` }
        ];
        ingResults.innerHTML = cards.map(c => `
            <div class="p-3 rounded-xl bg-teal-50/70 dark:bg-teal-900/20 border border-teal-100 dark:border-teal-800/40 text-center">
                <div class="text-[11px] font-semibold text-gray-500 dark:text-gray-400">${c.label}</div>
                <div class="text-base font-extrabold text-teal-700 dark:text-teal-300 mt-0.5">${c.val}</div>
            </div>
        `).join('');
    };

    ingSelect.addEventListener('change', recalcIng);
    ingVal.addEventListener('input', recalcIng);
    ingUnit.addEventListener('change', recalcIng);
    recalcIng();
}

// ==========================================
// 3. PAN & TIN RESIZER
// ==========================================
function calcPanArea(shape, a, b, unit) {
    const mult = unit === 'in' ? 6.4516 : 1; // convert in^2 to cm^2
    if (shape === 'round') return Math.PI * Math.pow(a / 2, 2) * mult;
    if (shape === 'square') return (a * a) * mult;
    return (a * b) * mult; // rect or loaf
}

function renderPanResizer() {
    const container = document.getElementById('tool-panel-pans');
    if (!container) return;

    container.innerHTML = `
        <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 space-y-4">
            <div class="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <h3 class="text-base font-bold flex items-center gap-2"><i class="fas fa-cake-candles text-teal-600"></i> Baking Pan & Tin Size Converter</h3>
                    <p class="text-xs text-gray-500 dark:text-gray-400">Convert recipe quantities between round, square, rectangular, and loaf tins of different sizes.</p>
                </div>
                <div class="inline-flex rounded-lg bg-gray-100 dark:bg-gray-700 p-0.5 self-start">
                    <button data-punit="in" class="pan-unit-btn px-3 py-1 rounded-md text-xs font-bold bg-white dark:bg-gray-600 text-teal-600 shadow-sm">Inches (in)</button>
                    <button data-punit="cm" class="pan-unit-btn px-3 py-1 rounded-md text-xs font-bold text-gray-500">Centimeters (cm)</button>
                </div>
            </div>

            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div class="p-3.5 rounded-xl bg-gray-50 dark:bg-gray-900/40 border border-gray-200 dark:border-gray-700 space-y-3">
                    <div class="text-xs font-bold uppercase tracking-wider text-gray-400">Original Recipe Pan</div>
                    <select id="pan-from-shape" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-semibold">
                        <option value="round">Round Tin</option>
                        <option value="square">Square Tin</option>
                        <option value="rect">Rectangle / Loaf Tin</option>
                    </select>
                    <div class="flex gap-2">
                        <div class="flex-1">
                            <label id="pan-from-a-lbl" class="block text-[11px] text-gray-400 mb-1">Diameter</label>
                            <input id="pan-from-a" type="number" value="8" step="0.5" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-bold">
                        </div>
                        <div id="pan-from-b-wrap" class="flex-1 hidden">
                            <label class="block text-[11px] text-gray-400 mb-1">Length</label>
                            <input id="pan-from-b" type="number" value="12" step="0.5" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-bold">
                        </div>
                    </div>
                </div>

                <div class="p-3.5 rounded-xl bg-teal-50/50 dark:bg-teal-900/15 border border-teal-200 dark:border-teal-800/50 space-y-3">
                    <div class="text-xs font-bold uppercase tracking-wider text-teal-600 dark:text-teal-400">Your Pan</div>
                    <select id="pan-to-shape" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-semibold">
                        <option value="round">Round Tin</option>
                        <option value="square">Square Tin</option>
                        <option value="rect" selected>Rectangle / Loaf Tin</option>
                    </select>
                    <div class="flex gap-2">
                        <div class="flex-1">
                            <label id="pan-to-a-lbl" class="block text-[11px] text-gray-400 mb-1">Width</label>
                            <input id="pan-to-a" type="number" value="9" step="0.5" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-bold">
                        </div>
                        <div id="pan-to-b-wrap" class="flex-1">
                            <label class="block text-[11px] text-gray-400 mb-1">Length</label>
                            <input id="pan-to-b" type="number" value="13" step="0.5" class="w-full px-3 py-2 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-sm font-bold">
                        </div>
                    </div>
                </div>
            </div>

            <div id="pan-result-banner" class="p-4 rounded-xl bg-teal-600 text-white flex flex-col sm:flex-row sm:items-center justify-between gap-2"></div>

            <!-- Live Ingredient List Scaler -->
            <div class="pt-3 border-t border-gray-100 dark:border-gray-700 space-y-2">
                <label class="block text-xs font-bold uppercase tracking-wider text-gray-400">Quick Ingredient Scaler (Paste or type ingredients to scale by the pan ratio)</label>
                <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <textarea id="pan-ing-input" rows="4" class="w-full p-3 rounded-xl border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-700 text-sm font-mono" placeholder="200g plain flour&#10;150g butter&#10;3 eggs&#10;1.5 tsp baking powder">200g plain flour
150g butter
150g caster sugar
3 eggs</textarea>
                    <div id="pan-ing-output" class="p-3 rounded-xl border border-teal-200 dark:border-teal-800 bg-teal-50/40 dark:bg-teal-900/15 text-sm font-mono whitespace-pre-wrap"></div>
                </div>
            </div>
        </div>
    `;

    let panUnit = 'in';
    const fShape = document.getElementById('pan-from-shape');
    const fA = document.getElementById('pan-from-a');
    const fB = document.getElementById('pan-from-b');
    const tShape = document.getElementById('pan-to-shape');
    const tA = document.getElementById('pan-to-a');
    const tB = document.getElementById('pan-to-b');
    const ingIn = document.getElementById('pan-ing-input');
    const ingOut = document.getElementById('pan-ing-output');

    const syncShapeUI = () => {
        document.getElementById('pan-from-b-wrap').classList.toggle('hidden', fShape.value !== 'rect');
        document.getElementById('pan-from-a-lbl').textContent = fShape.value === 'round' ? 'Diameter' : (fShape.value === 'square' ? 'Side' : 'Width');
        document.getElementById('pan-to-b-wrap').classList.toggle('hidden', tShape.value !== 'rect');
        document.getElementById('pan-to-a-lbl').textContent = tShape.value === 'round' ? 'Diameter' : (tShape.value === 'square' ? 'Side' : 'Width');
    };

    const recalcPan = () => {
        syncShapeUI();
        const areaFrom = Math.max(1, calcPanArea(fShape.value, parseFloat(fA.value) || 8, parseFloat(fB.value) || 8, panUnit));
        const areaTo = Math.max(1, calcPanArea(tShape.value, parseFloat(tA.value) || 8, parseFloat(tB.value) || 8, panUnit));
        const ratio = areaTo / areaFrom;
        const pct = Math.round(ratio * 100);

        let bakeNote = 'Keep baking time roughly the same, checking 5 mins early.';
        if (ratio > 1.2) bakeNote = 'Larger batch: may need 5–10 mins longer (or slightly lower temp if deep).';
        if (ratio < 0.8) bakeNote = 'Smaller batch: check 5–10 mins earlier so it doesn’t overbake.';

        document.getElementById('pan-result-banner').innerHTML = `
            <div>
                <div class="text-xs uppercase tracking-wider text-teal-100 font-bold">Scale Multiplier</div>
                <div class="text-2xl font-extrabold">${ratio.toFixed(2)}× <span class="text-sm font-normal text-teal-100">(${pct}% of original recipe)</span></div>
            </div>
            <div class="text-xs text-teal-50 max-w-sm">${bakeNote}</div>
        `;

        // Scale numbers in ingredient list
        const lines = ingIn.value.split('\n');
        ingOut.textContent = lines.map(line =>
            line.replace(/(\d+(?:\.\d+)?)/g, (m) => {
                const scaled = parseFloat(m) * ratio;
                return scaled >= 10 ? Math.round(scaled) : Number(scaled.toFixed(1));
            })
        ).join('\n');
    };

    container.querySelectorAll('.pan-unit-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const newUnit = btn.dataset.punit;
            if (newUnit !== panUnit) {
                const factor = newUnit === 'cm' ? 2.54 : 1 / 2.54;
                [fA, fB, tA, tB].forEach(el => { el.value = Number((parseFloat(el.value || 0) * factor).toFixed(1)); });
                panUnit = newUnit;
            }
            container.querySelectorAll('.pan-unit-btn').forEach(b => {
                b.className = b === btn
                    ? 'pan-unit-btn px-3 py-1 rounded-md text-xs font-bold bg-white dark:bg-gray-600 text-teal-600 shadow-sm'
                    : 'pan-unit-btn px-3 py-1 rounded-md text-xs font-bold text-gray-500';
            });
            recalcPan();
        });
    });

    [fShape, fA, fB, tShape, tA, tB, ingIn].forEach(el => {
        el.addEventListener('input', recalcPan);
        el.addEventListener('change', recalcPan);
    });
    recalcPan();
}

// ==========================================
// 4. REFERENCE SHEET
// ==========================================
function renderReferenceSheet() {
    const container = document.getElementById('tool-panel-reference');
    if (!container) return;

    const ovenRows = OVEN_TEMP_TABLE.map(r => `
        <tr class="border-b border-gray-100 dark:border-gray-700/60 text-xs md:text-sm">
            <td class="py-2 px-2 font-bold text-orange-600 dark:text-orange-400">Gas ${r.gas}</td>
            <td class="py-2 px-2 font-semibold">${r.convC}°C</td>
            <td class="py-2 px-2 font-semibold text-teal-600 dark:text-teal-400">${r.fanC}°C Fan</td>
            <td class="py-2 px-2">${r.f}°F</td>
            <td class="py-2 px-2 text-gray-500 dark:text-gray-400 hidden sm:table-cell">${r.desc}</td>
        </tr>
    `).join('');

    const eggSizes = [
        { size: 'Small', us: '43g / 1.5 oz', uk: 'Under 53g' },
        { size: 'Medium', us: '50g / 1.75 oz', uk: '53–63g' },
        { size: 'Large (Standard)', us: '57g / 2 oz', uk: '63–73g' },
        { size: 'Extra Large', us: '64g / 2.25 oz', uk: '73g+' }
    ];

    const subs = [
        { item: '1 cup Buttermilk', sub: '1 cup milk + 1 tbsp lemon juice or white vinegar (rest 5 mins)' },
        { item: '1 cup Self-Raising Flour', sub: '1 cup plain flour + 1½ tsp baking powder + ¼ tsp salt' },
        { item: '1 tsp Baking Powder', sub: '¼ tsp baking soda + ½ tsp cream of tartar' },
        { item: '1 tbsp Cornstarch (thickener)', sub: '2 tbsp all-purpose flour (or 1 tbsp arrowroot)' },
        { item: '1 cup Brown Sugar', sub: '1 cup white sugar + 1–2 tbsp molasses / treacle' },
        { item: '1 Egg (in baking)', sub: '1 tbsp ground flaxseed + 3 tbsp water, or 60g mashed banana' }
    ];

    container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                <h3 class="text-base font-bold mb-3 flex items-center gap-2"><i class="fas fa-fire text-orange-500"></i> Oven Temperature Chart</h3>
                <table class="w-full text-left">
                    <thead>
                        <tr class="text-[11px] uppercase tracking-wider text-gray-400 border-b border-gray-200 dark:border-gray-700">
                            <th class="py-1.5 px-2">Gas</th>
                            <th class="py-1.5 px-2">Conv.</th>
                            <th class="py-1.5 px-2">Fan</th>
                            <th class="py-1.5 px-2">°F</th>
                            <th class="py-1.5 px-2 hidden sm:table-cell">Heat</th>
                        </tr>
                    </thead>
                    <tbody>${ovenRows}</tbody>
                </table>
            </div>

            <div class="space-y-4">
                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                    <h3 class="text-base font-bold mb-3 flex items-center gap-2"><i class="fas fa-egg text-amber-500"></i> Egg & Butter Sizes</h3>
                    <div class="grid grid-cols-2 gap-2 mb-3">
                        ${eggSizes.map(e => `
                            <div class="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900/40 text-xs">
                                <div class="font-bold text-gray-800 dark:text-gray-200">${e.size}</div>
                                <div class="text-gray-500 dark:text-gray-400">US: ${e.us} · UK: ${e.uk}</div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="p-3 rounded-xl bg-amber-50 dark:bg-amber-900/20 text-xs text-amber-900 dark:text-amber-200">
                        <strong>Butter Sticks:</strong> 1 US Stick = <strong>113g</strong> = <strong>4 oz</strong> = <strong>½ cup</strong> = <strong>8 tbsp</strong>.
                    </div>
                </div>

                <div class="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 p-4">
                    <h3 class="text-base font-bold mb-3 flex items-center gap-2"><i class="fas fa-wand-magic-sparkles text-teal-600"></i> Quick Substitutions</h3>
                    <div class="space-y-2">
                        ${subs.map(s => `
                            <div class="p-2.5 rounded-xl bg-gray-50 dark:bg-gray-900/40 text-xs">
                                <div class="font-bold text-teal-700 dark:text-teal-300">${s.item}</div>
                                <div class="text-gray-600 dark:text-gray-300 mt-0.5">${s.sub}</div>
                            </div>
                        `).join('')}
                    </div>
                </div>
            </div>
        </div>
    `;
}
