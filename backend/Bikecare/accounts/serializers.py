from rest_framework import serializers
from django.contrib.auth.password_validation import validate_password
from .models import User
from django.contrib.auth import authenticate


class RegisterSerializer(serializers.ModelSerializer):

    password = serializers.CharField(
        write_only=True, min_length=8, validators=[validate_password]
    )

    class Meta:
        model = User
        fields = [
            "user_id",
            "first_name",
            "last_name",
            "email",
            "phone_no",
            "password",
        ]
        read_only_fields = ["user_id"]

    def create(self, validated_data):
        return User.objects.create_user(
            **validated_data, role="Customer", status="Active"
        )


class LoginSerializer(serializers.Serializer):
    email = serializers.EmailField()
    password = serializers.CharField(write_only=True)

    def validate(self, data):
        user = authenticate(email=data["email"], password=data["password"])

        if not user:
            raise serializers.ValidationError("Invalid email or password.")

        if user.status != "Active":
            raise serializers.ValidationError("This account is inactive.")

        data["user"] = user
        return data
