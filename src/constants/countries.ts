export interface Specialization {
  title: string;
  details: string[];
}

export interface Country {
  id: string;
  name: string;
  expertise: string;
  description: string;
  image: string;
  detailedSpecs: Specialization[];
  technicalStandards: string[];
  projectCount: string;
  bidAmount?: string;
  gallery?: string[];
}

export const countries: Country[] = [
  {
    id: 'usa',
    name: 'USA',
    expertise: 'Division 8 - Doors and Hardware & Division 10 - Specialties',
    description: 'Expert-level takeoff and estimation for specialized architectural sectors in the US market.',
    // Hero: Doors, Frames & Hardware showcase
    image: '/images/usa-doors-hardware.jpg',
    gallery: [
      // Hollow metal fire doors & anodized aluminum glazed entrance
      '/images/usa-hollow-metal-doors.jpg',
      // Commercial flush wood doors and hollow metal frames corridor
      '/images/usa-commercial-doors.jpg',
      // Commercial door hardware: Grade 1 lever, hinges, and overhead closer
      '/images/usa-door-hardware.jpg'
    ],
    detailedSpecs: [
      {
        title: 'Division 8: Doors & Openings',
        details: [
          'Hollow Metal Doors and Frames',
          'Flush Wood Doors (Stave Lumbar Core, Mineral Core)',
          'Finish Hardware (Grade 1 & 2)',
          'Access Control Integration',
          'Automatic Door Operators'
        ]
      },
      {
        title: 'Division 10: Specialties',
        details: [
          'Toilet Partitions & Accessories',
          'Corner Guards and Wall Protection',
          'Fire Protection Specialties',
          'Lockers and Storage Systems',
          'Signage and Wayfinding'
        ]
      }
    ],
    technicalStandards: ['ANSI/BHMA Standards', 'NFPA 80 (Fire Doors)', 'ADA Compliance', 'SDI (Steel Door Institute)'],
    projectCount: '500+',
    bidAmount: '$1B+'
  },
  {
    id: 'australia',
    name: 'Australia',
    expertise: 'Joinery',
    description: 'Precise joinery estimation and material analysis for residential and commercial Australian projects.',
    // Hero: Modern commercial joinery / reception counter
    image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      // Commercial reception counter joinery
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&q=80&w=1000',
      // Custom kitchen cabinetry — residential joinery
      'https://images.unsplash.com/photo-1556909172-54557c7e4fb7?auto=format&fit=crop&q=80&w=1000',
      // Timber wall panelling interior
      'https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&q=80&w=1000'
    ],
    detailedSpecs: [
      {
        title: 'Commercial Joinery',
        details: [
          'Reception Counters and Workstations',
          'Wall Paneling and Cladding',
          'Kitchenette and Staff Breakout Joinery',
          'Custom Cabinetry and Storage',
          'Solid Surface Fabrications'
        ]
      },
      {
        title: 'Residential Fit-outs',
        details: [
          'Wardrobe and Closet Systems',
          'Bathroom Vanities and Shaving Cabinets',
          'Stone and Laminate Benchtop Scheduling',
          'Bespoke Built-in Furniture'
        ]
      }
    ],
    technicalStandards: ['AS 4386 (Cabinetry)', 'AS 1288 (Glass)', 'NCC Compliance', 'WHS Standards'],
    projectCount: '100+'
  },
  {
    id: 'uae',
    name: 'UAE',
    expertise: 'Joinery and Furniture',
    description: 'High-end furniture and joinery solutions for the dynamic luxury market in the Middle East.',
    // Hero: Luxury hotel room with bespoke joinery and furniture
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      // Luxury hotel room fit-out — bespoke headboard, wardrobe, joinery
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80&w=1000',
      // Decorative veneer panelling / high-end woodwork detail
      'https://images.unsplash.com/photo-1618220179428-22790b461013?auto=format&fit=crop&q=80&w=1000',
      // Bespoke luxury fitted wardrobe / lacquered furniture
      'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=1000'
    ],
    detailedSpecs: [
      {
        title: 'Luxury Hospitality Joinery',
        details: [
          'High-end Hotel Room Fit-outs',
          'Decorative Woodwork and Inlays',
          'Custom Headboards and Bedding Units',
          'Vanity and Wardrobe Fabrication',
          'Fire-rated Joinery Compliance'
        ]
      },
      {
        title: 'Bespoke Furniture',
        details: [
          'Fixed and Loose Furniture Scheduling',
          'Veneer Matching and Selection',
          'Metal and Stone Integration',
          'Lacquered and Polished Finishes'
        ]
      }
    ],
    technicalStandards: ['Dubai Municipality Standards', 'Civil Defense Fire Codes', 'ISO 9001 Integration'],
    projectCount: 'Expanding'
  },
  {
    id: 'canada',
    name: 'Canada',
    expertise: 'Doors and Hardware',
    description: 'Reliable estimation for door systems and hardware specifications across Canadian provinces.',
    // Hero: Architectural wood door in a commercial building
    image: 'https://images.unsplash.com/photo-1509660933844-6910e12765a0?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      // Pressed steel / commercial building door entrance
      'https://images.unsplash.com/photo-1509660933844-6910e12765a0?auto=format&fit=crop&q=80&w=1000',
      // Architectural LEED wood doors & hollow metal frames
      '/images/usa-commercial-doors.jpg',
      // High-security lockset & door closer hardware detail
      '/images/usa-door-hardware.jpg'
    ],
    detailedSpecs: [
      {
        title: 'Door Systems',
        details: [
          'Pressed Steel Frames',
          'Architectural Wood Doors (Leed Certified)',
          'Aluminum Entrance Scheduling',
          'Thermal Performance Doors',
          'Acoustic Door Ratings (STC)'
        ]
      },
      {
        title: 'Hardware Selection',
        details: [
          'High-Security Locking Systems',
          'Keying Schedules and Master Key Systems',
          'Electrified Hardware Take-offs',
          'Thresholds and Weather Stripping'
        ]
      }
    ],
    technicalStandards: ['NBC (National Building Code)', 'ULC Standards', 'AWMAC Quality Standards'],
    projectCount: 'Expanding'
  },
  {
    id: 'uk',
    name: 'UK',
    expertise: 'Doors and Ironmongery',
    description: 'Specialized ironmongery and door set scheduling for complex UK construction standards.',
    // Hero: Classic architectural door with heritage ironmongery
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&q=80&w=1000',
    gallery: [
      // Pre-assembled timber fire-rated door sets
      '/images/usa-commercial-doors.jpg',
      // Architectural lever handle & closer ironmongery
      '/images/usa-door-hardware.jpg',
      // Commercial entrance & door assembly
      'https://images.unsplash.com/photo-1509660933844-6910e12765a0?auto=format&fit=crop&q=80&w=1000'
    ],
    detailedSpecs: [
      {
        title: 'Door Sets & Paneling',
        details: [
          'Pre-assembled Door Sets',
          'Fire-rated (FD30/FD60) door sets',
          'Specialist Acoustic Paneling',
          'Hospital and High-traffic Door types'
        ]
      },
      {
        title: 'Ironmongery Scheduling',
        details: [
          'Architectural Ironmongery Schedules',
          'Lever Furniture and Pull Handles',
          'Closing Devices and Floor Springs',
          'Signage and Accessibility Hardware'
        ]
      }
    ],
    technicalStandards: ['BS EN 1906 (Hardware)', 'BS 476 Part 22 (Fire)', 'Building Regs Part M', 'GAI Standards'],
    projectCount: 'Expanding'
  }
];
