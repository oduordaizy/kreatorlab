from django.contrib.auth.models import AbstractUser
from django.db import models


class User(AbstractUser):
    class Role(models.TextChoices):
        BUSINESS = "business", "Business"
        CREATOR = "creator", "Creator"
        CASHIER = "cashier", "Cashier"

    role = models.CharField(max_length=20, choices=Role.choices)

    @property
    def profile(self):
        """The profile that matches this user's role, or None if it is missing."""
        attr = {
            self.Role.BUSINESS: "business_profile",
            self.Role.CREATOR: "creator_profile",
            self.Role.CASHIER: "cashier_profile",
        }.get(self.role)
        return getattr(self, attr, None) if attr else None


class BusinessProfile(models.Model):
    class Category(models.TextChoices):
        RESTAURANT = "restaurant", "Restaurant or cafe"
        HAIR = "hair", "Hair"
        CLOTHING = "clothing", "Clothing"
        BEAUTY = "beauty", "Cosmetics or wigs"
        FITNESS = "fitness", "Fitness studio"
        OTHER = "other", "Other"

    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="business_profile")
    business_name = models.CharField(max_length=150)
    category = models.CharField(max_length=20, choices=Category.choices, default=Category.OTHER)
    location = models.CharField(max_length=150, blank=True)  # area or city
    address = models.CharField(max_length=255, blank=True)
    phone = models.CharField(max_length=30, blank=True)
    about = models.TextField(blank=True)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.business_name


class CreatorProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="creator_profile")
    display_name = models.CharField(max_length=150)
    city = models.CharField(max_length=100, blank=True)
    bio = models.TextField(blank=True)
    niche = models.CharField(max_length=100, blank=True)  # e.g. "food, beauty"
    instagram_handle = models.CharField(max_length=60, blank=True)
    tiktok_handle = models.CharField(max_length=60, blank=True)
    phone = models.CharField(max_length=30, blank=True)  # private, never shown to others
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.display_name


class CashierProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE, related_name="cashier_profile")
    business = models.ForeignKey(BusinessProfile, on_delete=models.CASCADE, related_name="cashiers")
    display_name = models.CharField(max_length=150)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return f"{self.display_name} ({self.business})"
