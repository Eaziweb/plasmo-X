// In-memory store for user medications and dosages
const userMedicationStore = new Map();

class UserMedication {
  static create(userId, medicationData) {
    const { medicationId, startDate, endDate, numberOfDosages } = medicationData;

    // Create dosage array
    const dosages = [];
    for (let i = 1; i <= numberOfDosages; i++) {
      dosages.push({
        number: i,
        status: 'pending', // 'pending', 'completed', 'verify'
        timestamp: null,
      });
    }

    const userMed = {
      userId,
      medicationId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      dosages,
      completionPercentage: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userMedicationStore.set(userId, userMed);
    return userMed;
  }

  static findByUserId(userId) {
    return userMedicationStore.get(userId);
  }

  static updateDosageStatus(userId, dosageNumber, status) {
    const userMed = this.findByUserId(userId);
    if (!userMed) return null;

    // Find and update dosage
    const dosage = userMed.dosages.find(d => d.number === dosageNumber);
    if (!dosage) return null;

    dosage.status = status;
    dosage.timestamp = new Date();

    // Calculate completion percentage
    const completedCount = userMed.dosages.filter(d => d.status === 'completed').length;
    userMed.completionPercentage = Math.round((completedCount / userMed.dosages.length) * 100);

    userMed.updatedAt = new Date();
    userMedicationStore.set(userId, userMed);

    return userMed;
  }

  static updateMedication(userId, medicationData) {
    const { medicationId, startDate, endDate, numberOfDosages } = medicationData;

    // Create new dosage array
    const dosages = [];
    for (let i = 1; i <= numberOfDosages; i++) {
      dosages.push({
        number: i,
        status: 'pending',
        timestamp: null,
      });
    }

    const userMed = {
      userId,
      medicationId,
      startDate: new Date(startDate),
      endDate: new Date(endDate),
      dosages,
      completionPercentage: 0,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    userMedicationStore.set(userId, userMed);
    return userMed;
  }

  static delete(userId) {
    return userMedicationStore.delete(userId);
  }

  static getAll() {
    return Array.from(userMedicationStore.values());
  }

  static calculateStats() {
    const stats = {
      totalUsers: userMedicationStore.size,
      activeUsers: 0,
      completionRate: 0,
      dosagesVerified: 0,
      dosagesPending: 0,
    };

    let totalCompletion = 0;
    let verifiedCount = 0;
    let pendingCount = 0;

    userMedicationStore.forEach((userMed) => {
      if (userMed.dosages.length > 0) {
        stats.activeUsers++;
        totalCompletion += userMed.completionPercentage;

        userMed.dosages.forEach((dosage) => {
          if (dosage.status === 'verify') verifiedCount++;
          if (dosage.status === 'pending') pendingCount++;
        });
      }
    });

    stats.completionRate = stats.activeUsers > 0 ? Math.round(totalCompletion / stats.activeUsers) : 0;
    stats.dosagesVerified = verifiedCount;
    stats.dosagesPending = pendingCount;

    return stats;
  }
}

export default UserMedication;
