from django.urls import path
from .views import CurrentUserView, RegisterView
from .views import RegisterView, LoginView, LogoutView, CurrentUserView
from .views import CustomerTestView, MechanicTestView, AdministratorTestView

urlpatterns = [
    path("register/", RegisterView.as_view(), name="register"),
    path("login/", LoginView.as_view(), name="login"),
    path("logout/", LogoutView.as_view(), name="logout"),
    path("me/", CurrentUserView.as_view(), name="current-user"),
    path("customer/test/", CustomerTestView.as_view(), name="customer-test"),
    path("mechanic/test/", MechanicTestView.as_view(), name="mechanic-test"),
    path(
        "administrator/test/",
        AdministratorTestView.as_view(),
        name="administrator-test",
    ),
]
