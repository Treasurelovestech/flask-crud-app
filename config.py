import os

class Config:
    """Base configuration class for the Flask application."""
    
    # Secret key for signing session cookies
    SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-key-please-change-in-production')
    
    # Base directory of the application
    BASE_DIR = os.path.abspath(os.path.dirname(__file__))
    
    # SQLite database configuration
    SQLALCHEMY_DATABASE_URI = os.environ.get(
        'DATABASE_URL', 
        f"sqlite:///{os.path.join(BASE_DIR, 'project.db')}"
    )
    
    # Disable SQLAlchmey event system (saves memory)
    SQLALCHEMY_TRACK_MODIFICATIONS = False
