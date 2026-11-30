from rest_framework.permissions import BasePermission


class _HasRole(BasePermission):
    role = None
    profile_attr = None

    def has_permission(self, request, view):
        user = request.user
        return bool(
            user
            and user.is_authenticated
            and user.role == self.role
            and hasattr(user, self.profile_attr)
        )


class IsBusiness(_HasRole):
    message = "Only business accounts can do this."
    role = "business"
    profile_attr = "business_profile"


class IsCreator(_HasRole):
    message = "Only creator accounts can do this."
    role = "creator"
    profile_attr = "creator_profile"


class IsCashier(_HasRole):
    message = "Only cashier accounts can do this."
    role = "cashier"
    profile_attr = "cashier_profile"


class IsBusinessOrCreator(BasePermission):
    message = "Only business and creator accounts can do this."

    def has_permission(self, request, view):
        return IsBusiness().has_permission(request, view) or IsCreator().has_permission(
            request, view
        )