"""
Database Seed Script
Creates initial admin user and sample products
Run with: python -m scripts.seed_db
"""
import sys
import os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from app.database import SessionLocal, engine, Base
from app.models.user import User
from app.models.product import Product
from app.utils.auth import hash_password


def seed():
    """Seed the database with initial data."""
    # Create all tables
    Base.metadata.create_all(bind=engine)

    db = SessionLocal()
    try:
        # Check if admin user already exists
        existing = db.query(User).filter(User.email == "admin@healthcrm.com").first()
        if existing:
            print("Admin user already exists. Skipping seed.")
            return

        # Create admin user
        admin = User(
            name="Admin User",
            email="admin@healthcrm.com",
            hashed_password=hash_password("admin123"),
            role="admin",
        )
        db.add(admin)

        # Create sample products
        products = [
            "CardioPlus", "NeuroShield", "ImmunoBoost", "RespiCare",
            "DermaGlow", "GastroEase", "OncoGuard", "OrthoFlex",
            "PediatricCare", "EndoBalance",
        ]
        for name in products:
            product = Product(name=name, is_active=True)
            db.add(product)

        db.commit()
        print("Database seeded successfully!")
        print(f"  Admin: admin@healthcrm.com / admin123")
        print(f"  Products: {len(products)} created")

    except Exception as e:
        db.rollback()
        print(f"Seed failed: {e}")
    finally:
        db.close()


if __name__ == "__main__":
    seed()
