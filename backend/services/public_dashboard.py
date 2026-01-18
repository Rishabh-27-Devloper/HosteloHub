from sqlalchemy import func, desc, case, and_, or_
from datetime import datetime, timedelta
from models import (
    db,
    Student, Hostel, Booking, Transaction,
    Wallet, WalletTransaction,
    Review, ReferralConfig,Facility,
    City, Locality, HostelOwner, HostelPhoto,HostelOwnerMap,HostelFacility,HostelRule,HostelView
)
import csv
from io import StringIO
from datetime import datetime, timezone

def get_homepage_statistics():
    total_hostels = db.session.query(func.count(Hostel.id)).scalar()
    total_students = db.session.query(func.count(Student.id)).scalar()
    total_bookings = db.session.query(func.count(Booking.id)).scalar()
    average_rating = db.session.query(func.avg(Review.rating)).scalar() or 0
    average_rating = round(average_rating, 2)
    
    return {
        "total_hostels": total_hostels,
        "total_students": total_students,
        "total_bookings": total_bookings,
        "average_rating": average_rating
    }

def get_all_facilities():
    """Retrieve all available facilities."""
    return Facility.query.all()

def get_all_cities():
    """Retrieve all available cities."""
    return City.query.all()

def get_all_localities():
    """Retrieve all available localities."""
    return Locality.query.all()

def get_all_hostel_types():
    """Retrieve all available hostel types."""
    return db.session.query(Hostel.hostel_type).distinct().all()