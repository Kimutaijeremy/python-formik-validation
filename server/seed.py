from app import app, db, Customer

with app.app_context():
    # Create tables
    db.create_all()
    
    # Clear existing data
    Customer.query.delete()
    
    # Add sample customers
    customers = [
        Customer(name="John Doe", email="john@example.com", age=30),
        Customer(name="Jane Smith", email="jane@example.com", age=25),
        Customer(name="Bob Johnson", email="bob@example.com", age=35),
    ]
    
    db.session.add_all(customers)
    db.session.commit()
    print("Database seeded!")