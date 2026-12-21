from django.db import models
from django.contrib.auth.models import AbstractBaseUser, BaseUserManager


class UserManager(BaseUserManager):

    def create_user(self, email, password=None, **extra_fields):
        if not email:
            raise ValueError("Email is required")

        email = self.normalize_email(email)

        user = self.model(email=email, **extra_fields)
        user.set_password(password)
        user.save(using=self._db)

        return user

    def create_superuser(self, email, password=None, **extra_fields):
        extra_fields.setdefault("role", "Administrator")
        extra_fields.setdefault("status", "Active")

        return self.create_user(email, password, **extra_fields)


class User(AbstractBaseUser):
    last_login = None
    ROLE_CHOICES = [
        ("Customer", "Customer"),
        ("Mechanic", "Mechanic"),
        ("Administrator", "Administrator"),
    ]

    STATUS_CHOICES = [
        ("Active", "Active"),
        ("Inactive", "Inactive"),
    ]

    user_id = models.BigAutoField(primary_key=True)

    first_name = models.CharField(max_length=100)
    last_name = models.CharField(max_length=100)

    email = models.CharField(max_length=255, unique=True)

    phone_no = models.CharField(max_length=20)

    role = models.CharField(max_length=20, choices=ROLE_CHOICES)

    status = models.CharField(max_length=20)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    objects = UserManager()

    USERNAME_FIELD = "email"
    REQUIRED_FIELDS = ["first_name", "last_name", "phone_no"]

    class Meta:
        managed = False
        db_table = "users"

    def __str__(self):
        return self.email
