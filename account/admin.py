from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin
from .models import User

class UserAdmin(BaseUserAdmin):
    # -------------------------------------------------------------------------
    # 1. LIST VIEW (The main table showing all users)
    # -------------------------------------------------------------------------
    # 'ordering' tells Django to sort the table alphabetically by email by default.
    ordering = ['email']
    
    # 'list_display' defines the columns in the table. 
    # ADDED: 'date_joined' so you can see when a new reader/writer signed up.
    list_display = ['email', 'first_name', 'last_name', 'is_staff', 'is_active', 'date_joined']
    
    # ADDED: 'list_filter' creates a sidebar on the right to easily filter the table 
    # (e.g., "Show me only active users" or "Show me only staff writers").
    list_filter = ['is_staff', 'is_active']
    
    # ADDED: 'search_fields' creates a search bar at the top to find users quickly.
    search_fields = ['email', 'first_name', 'last_name']

    # -------------------------------------------------------------------------
    # 2. EDIT VIEW (The screen when you click on an EXISTING user)
    # -------------------------------------------------------------------------
    fieldsets = (
        # Section 1: Changed 'None' to 'User Credentials' for a cleaner UI header.
        ('User Credentials', {'fields': ('email', 'password')}),
        
        # ADDED: Section for names, since blog authors usually need their real names displayed.
        ('Personal Info', {'fields': ('first_name', 'last_name')}),
        
        # Section 3: The roles and permissions.
        ('Permissions', {'fields': ('is_staff', 'is_active', 'is_superuser', 'groups', 'user_permissions')}),
        
        # ADDED: Section to track when they log in and when they joined.
        ('Important Dates', {'fields': ('last_login', 'date_joined')}),
    )

    # -------------------------------------------------------------------------
    # 3. ADD VIEW (The screen when you click "Add User" in the top right)
    # -------------------------------------------------------------------------
    add_fieldsets = (
        (None, {
            # 'classes': ('wide',) applies a CSS class that gives the form inputs 
            # more horizontal breathing room on the screen.
            'classes': ('wide',),
            # Required fields to create a new user safely (passwords must be typed twice).
            'fields': ('email', 'password1', 'password2', 'first_name', 'last_name', 'is_staff', 'is_active'),
        }),
    )

# Registers the custom User model with this new layout to the Django Admin panel.
admin.site.register(User, UserAdmin)