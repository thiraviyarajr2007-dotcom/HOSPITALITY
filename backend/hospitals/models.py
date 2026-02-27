from django.db import models
from api.models import User

class Hospital(models.Model):
    """Hospital Model"""
    
    class HospitalType(models.TextChoices):
        GENERAL = 'GENERAL', 'General Hospital'
        SPECIALTY = 'SPECIALTY', 'Specialty Hospital'
        TEACHING = 'TEACHING', 'Teaching Hospital'
        CLINIC = 'CLINIC', 'Clinic'
    
    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE', 'Active'
        INACTIVE = 'INACTIVE', 'Inactive'
        MAINTENANCE = 'MAINTENANCE', 'Under Maintenance'
    
    name = models.CharField(max_length=200)
    hospital_type = models.CharField(max_length=20, choices=HospitalType.choices, default=HospitalType.GENERAL)
    registration_number = models.CharField(max_length=50, unique=True)
    location = models.CharField(max_length=200)
    address = models.TextField()
    city = models.CharField(max_length=100)
    state = models.CharField(max_length=100)
    pincode = models.CharField(max_length=10)
    phone = models.CharField(max_length=15)
    email = models.EmailField()
    website = models.URLField(blank=True, null=True)
    capacity = models.PositiveIntegerField(help_text="Total bed capacity")
    occupied_beds = models.PositiveIntegerField(default=0)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    established_date = models.DateField(blank=True, null=True)
    logo = models.ImageField(upload_to='hospitals/logos/', blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'hospitals'
        ordering = ['name']
    
    def __str__(self):
        return self.name
    
    @property
    def available_beds(self):
        return self.capacity - self.occupied_beds
    
    @property
    def occupancy_rate(self):
        if self.capacity == 0:
            return 0
        return (self.occupied_beds / self.capacity) * 100


class Department(models.Model):
    """Department Model"""
    
    hospital = models.ForeignKey(Hospital, on_delete=models.CASCADE, related_name='departments')
    name = models.CharField(max_length=100)
    description = models.TextField(blank=True, null=True)
    head = models.ForeignKey(User, on_delete=models.SET_NULL, null=True, blank=True, related_name='headed_departments')
    floor = models.CharField(max_length=20, blank=True, null=True)
    phone_extension = models.CharField(max_length=10, blank=True, null=True)
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'departments'
        ordering = ['hospital', 'name']
        unique_together = ['hospital', 'name']
    
    def __str__(self):
        return f"{self.hospital.name} - {self.name}"
