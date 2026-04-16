// Outlet Model - Represents pharmacies and chemists
class Outlet {
  constructor(data) {
    this.id = data.id;
    this.userId = data.userId; // Reference to User
    this.name = data.name;
    this.type = data.type; // 'pharmacist' or 'chemist'
    this.location = data.location; // Nigerian state
    this.address = data.address || '';
    this.phone = data.phone || '';
    this.email = data.email || '';
    this.latitude = data.latitude || null;
    this.longitude = data.longitude || null;
    this.hours = data.hours || {
      opening: '08:00',
      closing: '20:00',
    };
    this.rating = data.rating || 0;
    this.reviews = data.reviews || [];
    this.isActive = data.isActive !== undefined ? data.isActive : true;
    this.verificationStatus = data.verificationStatus || 'pending'; // 'pending', 'verified', 'rejected'
    this.createdAt = data.createdAt || new Date();
    this.updatedAt = data.updatedAt || new Date();
  }

  toJSON() {
    return {
      id: this.id,
      userId: this.userId,
      name: this.name,
      type: this.type,
      location: this.location,
      address: this.address,
      phone: this.phone,
      email: this.email,
      latitude: this.latitude,
      longitude: this.longitude,
      hours: this.hours,
      rating: this.rating,
      reviewCount: this.reviews.length,
      isActive: this.isActive,
      verificationStatus: this.verificationStatus,
      createdAt: this.createdAt,
    };
  }

  addReview(userId, rating, comment) {
    this.reviews.push({
      userId,
      rating,
      comment,
      createdAt: new Date(),
    });
    this.updateRating();
  }

  updateRating() {
    if (this.reviews.length === 0) {
      this.rating = 0;
      return;
    }
    const totalRating = this.reviews.reduce((sum, review) => sum + review.rating, 0);
    this.rating = (totalRating / this.reviews.length).toFixed(1);
  }

  verify() {
    this.verificationStatus = 'verified';
    this.updatedAt = new Date();
  }

  reject(reason) {
    this.verificationStatus = 'rejected';
    this.rejectReason = reason;
    this.updatedAt = new Date();
  }

  deactivate() {
    this.isActive = false;
    this.updatedAt = new Date();
  }
}

module.exports = Outlet;
