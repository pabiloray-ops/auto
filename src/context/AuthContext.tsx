import React, { createContext, useContext, useState, useEffect } from 'react';
import { UserProfile, DealerInquiry, ReservationTransaction } from '../types';

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  login: (email: string, name?: string) => void;
  register: (name: string, email: string, city: string, country: string) => void;
  quickLoginDemo: (profileType: 'amsterdam' | 'europe') => void;
  logout: () => void;
  toggleFavoriteCar: (carId: string) => void;
  isCarSaved: (carId: string) => boolean;
  addInquiry: (inquiry: Omit<DealerInquiry, 'id' | 'createdAt' | 'status'>) => DealerInquiry;
  addReservation: (reservation: Omit<ReservationTransaction, 'id' | 'timestamp' | 'status' | 'qrCodeToken'>) => ReservationTransaction;
}

const STORAGE_KEY = 'globalautodrive_user_session';

const DEMO_PROFILES: Record<'amsterdam' | 'europe', UserProfile> = {
  amsterdam: {
    id: 'user_amsterdam_01',
    name: 'Hendrik van der Berg',
    email: 'h.vanderberg@randstad-capital.nl',
    city: 'Amsterdam',
    country: 'Netherlands',
    savedCarIds: ['toyota-rav4-prime-2024', 'tesla-model-y-performance-2024', 'cadillac-lyriq-luxury-awd-2024'],
    savedSearches: [
      { segment: 'SUV', region: 'Japan', maxPrice: 60000 }
    ],
    inquiries: [
      {
        id: 'INQ-94812',
        carId: 'toyota-rav4-prime-2024',
        carName: 'Toyota RAV4 Prime Plug-in Hybrid AWD',
        customerName: 'Hendrik van der Berg',
        email: 'h.vanderberg@randstad-capital.nl',
        phone: '+31 20 894 3102',
        inquiryType: 'European Highway Test Drive',
        preferredDate: '2025-04-12',
        preferredTime: '14:30',
        message: 'Interested in evaluating EV city range for Amsterdam Zero-Emission Zones and European fleet leasing benefits.',
        status: 'Appointment Scheduled',
        createdAt: '2025-03-28'
      }
    ],
    reservations: [
      {
        id: 'RES-NL-7729',
        carId: 'toyota-rav4-prime-2024',
        carName: 'Toyota RAV4 Prime Plug-in Hybrid AWD',
        carPrice: 52900,
        depositAmount: 500,
        paymentType: 'Holding Deposit (€500)',
        paymentMethod: 'iDEAL / Klarna',
        customerName: 'Hendrik van der Berg',
        email: 'h.vanderberg@randstad-capital.nl',
        city: 'Amsterdam',
        country: 'Netherlands',
        postalCode: '1101 DJ',
        tuvPackageIncluded: true,
        homeDeliverySelected: false,
        totalPaid: 500,
        timestamp: '2025-03-29T10:15:00Z',
        status: 'Confirmed',
        qrCodeToken: 'GAD-AMS-NL-882194'
      }
    ]
  },
  europe: {
    id: 'user_europe_02',
    name: 'Sophie Laurent',
    email: 'sophie.laurent@benelux-mobility.eu',
    city: 'Brussels',
    country: 'Belgium',
    savedCarIds: ['ford-mustang-dark-horse-2024', 'lexus-rx-500h-f-sport-2024'],
    savedSearches: [
      { segment: 'Coupe', region: 'North America' }
    ],
    inquiries: [
      {
        id: 'INQ-78321',
        carId: 'ford-mustang-dark-horse-2024',
        carName: 'Ford Mustang Dark Horse 5.0L V8 Fastback',
        customerName: 'Sophie Laurent',
        email: 'sophie.laurent@benelux-mobility.eu',
        phone: '+32 2 588 4120',
        inquiryType: 'RDW, EU CoC & CarFax Docs',
        message: 'Please send the complete RDW IKS single approval certificate, EU CoC paperwork, and Rotterdam port customs clearance.',
        status: 'Documentation Ready',
        createdAt: '2025-03-25'
      }
    ],
    reservations: []
  }
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        // Migrate legacy demo session cities seamlessly if present
        if (parsed?.city === 'Frankfurt am Main' && parsed?.email === 'm.weber@frankfurt-invest.de') {
          return DEMO_PROFILES.amsterdam;
        }
        return parsed;
      }
    } catch {
      // Fallback
    }
    return DEMO_PROFILES.amsterdam;
  });

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [user]);

  const login = (email: string, name?: string) => {
    const existing = user ? { ...user } : DEMO_PROFILES.amsterdam;
    setUser({
      ...existing,
      id: `usr_${Date.now()}`,
      email,
      name: name || email.split('@')[0] || 'Car Enthusiast',
    });
  };

  const register = (name: string, email: string, city: string, country: string) => {
    const newUser: UserProfile = {
      id: `usr_${Date.now()}`,
      name,
      email,
      city,
      country,
      savedCarIds: ['toyota-rav4-prime-2024'],
      savedSearches: [],
      inquiries: [],
      reservations: [],
    };
    setUser(newUser);
  };

  const quickLoginDemo = (profileType: 'amsterdam' | 'europe') => {
    setUser(DEMO_PROFILES[profileType]);
  };

  const logout = () => {
    setUser(null);
  };

  const toggleFavoriteCar = (carId: string) => {
    if (!user) {
      setUser({
        id: `guest_${Date.now()}`,
        name: 'Guest Collector',
        email: 'guest@globalautodrive.eu',
        city: 'Amsterdam',
        country: 'Netherlands',
        savedCarIds: [carId],
        savedSearches: [],
        inquiries: [],
        reservations: [],
      });
      return;
    }

    const exists = user.savedCarIds.includes(carId);
    const updated = exists
      ? user.savedCarIds.filter(id => id !== carId)
      : [...user.savedCarIds, carId];

    setUser({
      ...user,
      savedCarIds: updated,
    });
  };

  const isCarSaved = (carId: string): boolean => {
    return user ? user.savedCarIds.includes(carId) : false;
  };

  const addInquiry = (inquiryData: Omit<DealerInquiry, 'id' | 'createdAt' | 'status'>): DealerInquiry => {
    const newInquiry: DealerInquiry = {
      ...inquiryData,
      id: `INQ-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'Received',
      createdAt: new Date().toISOString().split('T')[0],
    };

    if (user) {
      setUser({
        ...user,
        inquiries: [newInquiry, ...(user.inquiries || [])],
      });
    }

    return newInquiry;
  };

  const addReservation = (
    reservationData: Omit<ReservationTransaction, 'id' | 'timestamp' | 'status' | 'qrCodeToken'>
  ): ReservationTransaction => {
    const newReservation: ReservationTransaction = {
      ...reservationData,
      id: `RES-NL-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString(),
      status: 'Confirmed',
      qrCodeToken: `GAD-AMS-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
    };

    if (user) {
      setUser({
        ...user,
        reservations: [newReservation, ...(user.reservations || [])],
      });
    }

    return newReservation;
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        register,
        quickLoginDemo,
        logout,
        toggleFavoriteCar,
        isCarSaved,
        addInquiry,
        addReservation,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
