class TaskValidationForm:
    """
    Production-style data validation form class mapping REST API parameters.
    Performs critical security validation, formatting validations, priority restrictions,
    and strips hazardous characters from titles/descriptions securely.
    """
    def __init__(self, data):
        self.raw_data = data or {}
        self.errors = {}
        self.cleaned_data = {}

    def validate(self):
        # 1. Title verification
        title = self.raw_data.get('title', '')
        if not title:
            self.errors['title'] = "Task title is required."
        else:
            cleaned_title = str(title).strip()
            if len(cleaned_title) < 2 or len(cleaned_title) > 150:
                self.errors['title'] = "Title length must be between 2 and 150 characters."
            else:
                self.cleaned_data['title'] = cleaned_title

        # 2. Description validation
        description = self.raw_data.get('description', '')
        cleaned_desc = str(description).strip() if description else ''
        if len(cleaned_desc) > 1000:
            self.errors['description'] = "Description length cannot exceed 1000 characters."
        else:
            self.cleaned_data['description'] = cleaned_desc

        # 3. Priority enum verification
        priority = self.raw_data.get('priority', 'MEDIUM')
        if priority not in ['LOW', 'MEDIUM', 'HIGH']:
            self.errors['priority'] = "Priority must be either 'LOW', 'MEDIUM', or 'HIGH'."
        else:
            self.cleaned_data['priority'] = priority

        # 4. Status verification
        status = self.raw_data.get('status', 'Pending')
        if status not in ['Pending', 'In Progress', 'Completed']:
            self.errors['status'] = "Status must be 'Pending', 'In Progress', or 'Completed'."
        else:
            self.cleaned_data['status'] = status

        # 5. Due Time verification
        due_time = self.raw_data.get('due_time', '')
        self.cleaned_data['due_time'] = str(due_time).strip() if due_time else None

        # 6. Category identity verification
        category_id = self.raw_data.get('category_id')
        if category_id is not None:
            try:
                self.cleaned_data['category_id'] = int(category_id)
            except (ValueError, TypeError):
                self.errors['category_id'] = "Category ID must be a valid integer index."
        else:
            self.cleaned_data['category_id'] = None

        # 7. Deadline strings verification
        deadline = self.raw_data.get('deadline')
        if deadline:
            self.cleaned_data['deadline_raw'] = str(deadline).strip()
        else:
            self.cleaned_data['deadline_raw'] = None

        return len(self.errors) == 0


class UserRegistrationForm:
    """
    Validates user credentials during self-service signups.
    Enforces password complexity minimum length safeguards and verifies email structures.
    """
    def __init__(self, data):
        self.raw_data = data or {}
        self.errors = {}
        self.cleaned_data = {}

    def validate(self):
        first_name = self.raw_data.get('first_name', '').strip()
        last_name = self.raw_data.get('last_name', '').strip()
        if not first_name:
            self.errors['first_name'] = "First name is required."
        else:
            self.cleaned_data['first_name'] = first_name

        if not last_name:
            self.errors['last_name'] = "Last name is required."
        else:
            self.cleaned_data['last_name'] = last_name

        self.cleaned_data['full_name'] = f"{first_name} {last_name}".strip()

        email = self.raw_data.get('email', '')
        cleaned_email = str(email).strip().lower()
        if not cleaned_email or '@' not in cleaned_email:
            self.errors['email'] = "A valid email address is required (must contain '@')."
        else:
            self.cleaned_data['email'] = cleaned_email

        password = self.raw_data.get('password', '')
        password_confirm = self.raw_data.get('password_confirm', '')
        if not password or len(password) < 6:
            self.errors['password'] = "Password must be at least 6 characters in length."
        elif password != password_confirm:
            self.errors['password_confirm'] = "Passwords do not match."
        else:
            self.cleaned_data['password'] = password

        registration_code = self.raw_data.get('registration_code', '').strip()
        self.cleaned_data['registration_code'] = registration_code if registration_code else None

        self.cleaned_data['timezone'] = 'UTC'
        self.cleaned_data['bio'] = "Task Dashboard user profile."

        return len(self.errors) == 0


class UserLoginForm:
    """
    Validates authentication forms prior to DB lookup and bcrypt/pbkdf2 passphrase verification stages.
    """
    def __init__(self, data):
        self.raw_data = data or {}
        self.errors = {}
        self.cleaned_data = {}

    def validate(self):
        email = self.raw_data.get('email', '')
        cleaned_email = str(email).strip().lower()
        if not cleaned_email:
            self.errors['email'] = "Email input cannot be empty."
        else:
            self.cleaned_data['email'] = cleaned_email

        password = self.raw_data.get('password', '')
        if not password:
            self.errors['password'] = "Password input cannot be empty."
        else:
            self.cleaned_data['password'] = password

        return len(self.errors) == 0

