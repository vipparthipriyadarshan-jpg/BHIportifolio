/* ========================================
   BLESSING HOUSE INTERIOR — Portfolio JS
   Multi-Gallery with Blue & White Theme
   ======================================== */

(function () {
    'use strict';

    // --- Gallery Configurations ---
    const GALLERIES = {
        'master-bedroom': {
            folder: 'master bedroom',
            label: 'Master Bedroom',
            files: [
                'WhatsApp Image 2026-05-21 at 4.29.15 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.29.15 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.30.27 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.30.27 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.31.20 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.33.04 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.33.05 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.34.35 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.37.07 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.37.08 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.39.14 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.39.15 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.41.09 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.43.20 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.43.21 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.43.21 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 4.43.21 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.45.11 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.45.11 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.46.19 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.46.19 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.46.20 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.46.20 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.49.22 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.49.22 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.51.29 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.52.10 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.52.10 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.52.11 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.53.00 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.53.00 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.54.22 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.54.23 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.55.40 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.55.40 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 4.55.40 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.44 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.44 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.44 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.45 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.45 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 4.56.45 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.58.57 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 4.58.57 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 4.58.58 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 5.03.07 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 5.03.54 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 5.03.54 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 5.03.54 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 5.05.13 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 5.05.13 PM.jpeg',
                'WhatsApp Image 2026-05-21 at 5.05.14 PM (1).jpeg',
                'WhatsApp Image 2026-05-21 at 5.05.14 PM (2).jpeg',
                'WhatsApp Image 2026-05-21 at 5.05.14 PM.jpeg'
            ]
        },
        'children-bedroom': {
            folder: 'children bedroom',
            label: 'Children Bedroom',
            files: [
                'WhatsApp Image 2026-05-22 at 1.00.19 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.01.04 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.01.04 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.01.04 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.01.05 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.01.05 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.08.20 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.09.06 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.09.07 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.09.07 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.09.07 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.10.03 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.10.03 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.10.04 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.11.07 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.11.08 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.11.08 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.11.09 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.12.03 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.12.04 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.12.04 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.12.04 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.23 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.23 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.24 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.24 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.24 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.25 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.25 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.25 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.26 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.27 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.14.27 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.45 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.46 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.46 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.46 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.47 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.47 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.48 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.48 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.48 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.49 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.49 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.49 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.50 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.50 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.50 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.50 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.16.51 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.17.56 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.17.56 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.14 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.14 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.15 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.15 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.15 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.16 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.16 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.16 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.16 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.17 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.17 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.21.17 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.22.53 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.22.53 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.45 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.45 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.46 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.46 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.47 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.47 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.24.47 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.25.31 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.26.38 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.27.45 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.27.45 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.27.45 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.27.45 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.28.27 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.28.28 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.28.28 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.41 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.41 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.42 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.42 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.42 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.42 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.43 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.43 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.44 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.44 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.44 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.29.44 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.30.01 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.30.02 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.30.02 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.31.03 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.31.03 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.31.04 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.32.58 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.32.59 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.32.59 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.32.59 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.00 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.00 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.00 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.01 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.01 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.01 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.01 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.02 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.33.02 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.34.11 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.34.11 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 1.34.12 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 1.34.12 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 1.34.12 PM.jpeg'
            ]
        },
        'kitchen': {
            folder: 'kitchen',
            label: 'Kitchen',
            files: [
                'WhatsApp Image 2026-05-22 at 3.26.53 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.31.53 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.31.53 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.33.50 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.33.50 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 3.33.50 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.58 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.58 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.58 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.59 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.59 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 3.36.59 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.39.26 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.40.56 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.44.07 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.45.45 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.45.45 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.45.46 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.45.46 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.46.54 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.46.54 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.46.55 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.48.24 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.48.24 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.49.43 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.49.43 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 3.50.52 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 3.50.52 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.09 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.09 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.10 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.10 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.10 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 4.01.10 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.02.05 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.02.06 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.02.06 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.45 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.45 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.46 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.46 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.46 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 4.03.46 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.22.39 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.22.40 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.22.40 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.22.40 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.24.35 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.10 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.10 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.10 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.11 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.11 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.12 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.12 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.12 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.58 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.26.59 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.28.01 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.28.01 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.28.02 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.28.02 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.28.02 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.37 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.38 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.38 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.38 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.38 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.29.39 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.30.09 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.30.09 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.30.51 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.30.51 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.32.17 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.32.52 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.32.52 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.34.35 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.34.35 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.35.19 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.35.20 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.35.20 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.35 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.36 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.36 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.37 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.37 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.37 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.37 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.38 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.38 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.38 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.36.39 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.38.39 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.39.38 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.39.38 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.39.39 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.39.39 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.40.33 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.40.33 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.40.34 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.40.34 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.40.34 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.42.41 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.41 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.41 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.42 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.42 PM (2).jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.42 PM (3).jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.42 PM.jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.43 PM (1).jpeg',
                'WhatsApp Image 2026-05-22 at 4.43.43 PM.jpeg'
            ]
        },
        'tv-unit': {
            folder: 'Tv unit',
            label: 'TV Unit',
            files: [
                'WhatsApp Image 2026-05-23 at 1.00.04 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.00.04 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.00.05 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.02.02 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.03.31 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.03.31 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.04.29 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.07.56 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.10.29 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.11.58 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.12.29 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.13.34 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.15.31 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.15.31 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.16.56 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.16.56 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 1.16.56 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.23.16 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.23.16 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.23.53 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.24.24 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.25.40 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.25.41 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.28.19 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.30.03 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.30.48 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.31.07 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.32.32 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.32.32 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 1.32.32 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.32.33 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.32.33 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 1.32.33 PM (3).jpeg', 'WhatsApp Image 2026-05-23 at 1.32.33 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.34.28 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.34.28 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.34.29 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 1.34.29 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 1.34.29 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.35.51 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.35.52 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.37.27 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.38.27 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.39.10 PM.jpeg', 'WhatsApp Image 2026-05-23 at 1.39.46 PM.jpeg', 'WhatsApp Image 2026-05-23 at 12.56.30 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 12.56.30 PM.jpeg', 'WhatsApp Image 2026-05-23 at 12.57.33 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 12.57.33 PM.jpeg', 'WhatsApp Image 2026-05-23 at 12.58.06 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 12.58.06 PM.jpeg', 'WhatsApp Image 2026-05-23 at 12.58.07 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.03.35 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.03.36 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.04.03 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.04.39 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.04.39 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.07.05 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.07.05 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 2.07.05 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.08.06 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.08.06 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.08.07 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.08.07 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.09.16 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.09.16 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.10.53 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.10.53 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 2.10.53 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.17.34 PM (1).jpeg', 'WhatsApp Image 2026-05-23 at 2.17.34 PM (2).jpeg', 'WhatsApp Image 2026-05-23 at 2.18.09 PM.jpeg', 'WhatsApp Image 2026-05-23 at 2.18.29 PM.jpeg'
            ]
        }
    };

    const BATCH_SIZE = 12;
    const galleryState = {};
    let currentLightboxGallery = null;
    let currentLightboxIndex = 0;

    // Init state for each gallery
    Object.keys(GALLERIES).forEach(key => {
        galleryState[key] = { currentBatch: 0 };
    });

    // --- DOM ---
    const $loader = document.getElementById('loader');
    const $navbar = document.getElementById('navbar');
    const $navToggle = document.getElementById('nav-toggle');
    const $mobileMenu = document.getElementById('mobile-menu');
    const $lightbox = document.getElementById('lightbox');
    const $lightboxImg = document.getElementById('lightbox-img');
    const $lightboxClose = document.getElementById('lightbox-close');
    const $lightboxPrev = document.getElementById('lightbox-prev');
    const $lightboxNext = document.getElementById('lightbox-next');
    const $lightboxCurrent = document.getElementById('lightbox-current');
    const $lightboxTotal = document.getElementById('lightbox-total');
    const $particles = document.getElementById('particles');

    // --- Loader ---
    function hideLoader() {
        setTimeout(() => {
            $loader.classList.add('hidden');
            document.body.classList.remove('no-scroll');
            animateOnScroll();
            animateCounters();
        }, 2000);
    }

    // --- Particles ---
    function createParticles() {
        for (let i = 0; i < 25; i++) {
            const p = document.createElement('div');
            p.classList.add('particle');
            p.style.left = Math.random() * 100 + '%';
            p.style.animationDuration = (6 + Math.random() * 10) + 's';
            p.style.animationDelay = Math.random() * 8 + 's';
            p.style.width = (1 + Math.random() * 2) + 'px';
            p.style.height = p.style.width;
            $particles.appendChild(p);
        }
    }

    // --- Navbar ---
    function handleNavScroll() {
        const heroSection = document.getElementById('home');
        const heroBottom = heroSection ? heroSection.offsetTop + heroSection.offsetHeight : 0;
        const scrollY = window.scrollY;

        if (scrollY > 60) {
            $navbar.classList.add('scrolled');
        } else {
            $navbar.classList.remove('scrolled');
        }

        // On hero detection for transparent nav
        if (scrollY < heroBottom - 80) {
            $navbar.classList.add('on-hero');
        } else {
            $navbar.classList.remove('on-hero');
        }

        // Active nav link
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        let current = '';
        sections.forEach(s => { if (scrollY >= s.offsetTop - 120) current = s.id; });
        navLinks.forEach(l => {
            l.classList.remove('active');
            if (l.getAttribute('href') === '#' + current) l.classList.add('active');
        });
    }

    // --- Mobile Menu ---
    function toggleMobileMenu() { $navToggle.classList.toggle('active'); $mobileMenu.classList.toggle('active'); document.body.classList.toggle('no-scroll'); }
    function closeMobileMenu() { $navToggle.classList.remove('active'); $mobileMenu.classList.remove('active'); document.body.classList.remove('no-scroll'); }

    // --- Gallery ---
    function getImagePath(folder, filename) {
        return encodeURIComponent(folder) + '/' + encodeURIComponent(filename);
    }

    function loadBatch(galleryKey) {
        const gallery = GALLERIES[galleryKey];
        const state = galleryState[galleryKey];
        const grid = document.getElementById('gallery-' + galleryKey);
        const btn = document.getElementById('btn-' + galleryKey);
        if (!grid || !gallery) return;

        const start = state.currentBatch * BATCH_SIZE;
        const end = Math.min(start + BATCH_SIZE, gallery.files.length);
        if (start >= gallery.files.length) return;

        for (let i = start; i < end; i++) {
            const item = document.createElement('div');
            item.classList.add('gallery-item');
            item.setAttribute('data-gallery', galleryKey);
            item.setAttribute('data-index', i);

            const img = document.createElement('img');
            img.src = getImagePath(gallery.folder, gallery.files[i]);
            img.alt = gallery.label + ' Interior Design ' + (i + 1);
            img.loading = 'lazy';

            const overlay = document.createElement('div');
            overlay.classList.add('gallery-item-overlay');
            const label = document.createElement('span');
            label.classList.add('gallery-item-label');
            label.textContent = gallery.label + ' — View ' + (i + 1);
            overlay.appendChild(label);

            const zoom = document.createElement('div');
            zoom.classList.add('gallery-item-zoom');
            zoom.innerHTML = '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35"/><path d="M11 8v6M8 11h6"/></svg>';

            item.appendChild(img);
            item.appendChild(overlay);
            item.appendChild(zoom);
            item.addEventListener('click', () => openLightbox(galleryKey, i));
            grid.appendChild(item);

            setTimeout(() => item.classList.add('visible'), (i - start) * 60 + 30);
        }

        state.currentBatch++;
        if (btn && state.currentBatch * BATCH_SIZE >= gallery.files.length) {
            btn.classList.add('hidden');
        }
    }

    // --- Lightbox ---
    function openLightbox(galleryKey, index) {
        currentLightboxGallery = galleryKey;
        currentLightboxIndex = index;
        updateLightboxImage();
        $lightbox.classList.add('active');
        document.body.classList.add('no-scroll');
    }

    function closeLightbox() {
        $lightbox.classList.remove('active');
        document.body.classList.remove('no-scroll');
    }

    function updateLightboxImage() {
        const gallery = GALLERIES[currentLightboxGallery];
        const path = getImagePath(gallery.folder, gallery.files[currentLightboxIndex]);
        $lightboxImg.src = path;
        $lightboxImg.alt = gallery.label + ' Interior ' + (currentLightboxIndex + 1);
        $lightboxCurrent.textContent = currentLightboxIndex + 1;
        $lightboxTotal.textContent = gallery.files.length;
        $lightboxImg.style.animation = 'none';
        $lightboxImg.offsetHeight;
        $lightboxImg.style.animation = '';
    }

    function prevLightbox() {
        const gallery = GALLERIES[currentLightboxGallery];
        currentLightboxIndex = (currentLightboxIndex - 1 + gallery.files.length) % gallery.files.length;
        updateLightboxImage();
    }

    function nextLightbox() {
        const gallery = GALLERIES[currentLightboxGallery];
        currentLightboxIndex = (currentLightboxIndex + 1) % gallery.files.length;
        updateLightboxImage();
    }

    // --- Counter Animation ---
    function animateCounters() {
        document.querySelectorAll('.stat-number[data-count]').forEach(counter => {
            const target = parseInt(counter.getAttribute('data-count'));
            const duration = 2200;
            const start = performance.now();
            function update(t) {
                const elapsed = t - start;
                const progress = Math.min(elapsed / duration, 1);
                const eased = 1 - Math.pow(1 - progress, 3);
                counter.textContent = Math.round(target * eased);
                if (progress < 1) requestAnimationFrame(update);
            }
            requestAnimationFrame(update);
        });
    }

    // --- Scroll Animations ---
    function animateOnScroll() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const delay = entry.target.getAttribute('data-delay') || 0;
                    setTimeout(() => entry.target.classList.add('animated'), parseInt(delay));
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: '0px 0px -50px 0px' });
        document.querySelectorAll('[data-animate]').forEach(el => observer.observe(el));
    }

    // --- Smooth Scroll ---
    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(a => {
            a.addEventListener('click', function (e) {
                e.preventDefault();
                const target = document.querySelector(this.getAttribute('href'));
                if (target) { closeMobileMenu(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
            });
        });
    }

    // --- Keyboard ---
    function handleKeyboard(e) {
        if (!$lightbox.classList.contains('active')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') prevLightbox();
        if (e.key === 'ArrowRight') nextLightbox();
    }

    // --- Touch Swipe ---
    let touchStartX = 0;
    function handleTouchStart(e) { touchStartX = e.changedTouches[0].screenX; }
    function handleTouchEnd(e) {
        const diff = touchStartX - e.changedTouches[0].screenX;
        if (Math.abs(diff) > 50) { diff > 0 ? nextLightbox() : prevLightbox(); }
    }



    // --- Init ---
    function init() {
        document.body.classList.add('no-scroll');
        hideLoader();
        createParticles();

        // Load initial batches for all galleries
        Object.keys(GALLERIES).forEach(key => loadBatch(key));

        // Set hero navbar class
        $navbar.classList.add('on-hero');

        window.addEventListener('scroll', handleNavScroll, { passive: true });
        $navToggle.addEventListener('click', toggleMobileMenu);
        document.querySelectorAll('.mobile-nav-link').forEach(l => l.addEventListener('click', closeMobileMenu));

        // Load more buttons
        Object.keys(GALLERIES).forEach(key => {
            const btn = document.getElementById('btn-' + key);
            if (btn) btn.addEventListener('click', () => loadBatch(key));
        });

        $lightboxClose.addEventListener('click', closeLightbox);
        $lightboxPrev.addEventListener('click', prevLightbox);
        $lightboxNext.addEventListener('click', nextLightbox);
        $lightbox.querySelector('.lightbox-backdrop').addEventListener('click', closeLightbox);

        document.addEventListener('keydown', handleKeyboard);
        $lightbox.addEventListener('touchstart', handleTouchStart, { passive: true });
        $lightbox.addEventListener('touchend', handleTouchEnd, { passive: true });

        setupSmoothScroll();
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
    else init();
})();
