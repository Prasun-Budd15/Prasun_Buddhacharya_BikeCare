from rest_framework.permissions import BasePermission


class IsCustomer(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.status == "Active"
            and request.user.role == "Customer"
        )


class IsMechanic(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.status == "Active"
            and request.user.role == "Mechanic"
        )


class IsAdministrator(BasePermission):
    def has_permission(self, request, view):
        return (
            request.user.is_authenticated
            and request.user.status == "Active"
            and request.user.role == "Administrator"
        )

