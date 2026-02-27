from django.db import models
from api.models import User
from patients.models import Patient
from staff.models import StaffMember

class Prescription(models.Model):
    """Prescription Model"""
    
    class Status(models.TextChoices):
        ACTIVE = 'ACTIVE', 'Active'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'
    
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='prescriptions')
    doctor = models.ForeignKey(StaffMember, on_delete=models.CASCADE, related_name='prescriptions')
    prescription_date = models.DateField(auto_now_add=True)
    diagnosis = models.TextField()
    notes = models.TextField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.ACTIVE)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'prescriptions'
        ordering = ['-prescription_date']
    
    def __str__(self):
        return f"Prescription for {self.patient.user.get_full_name()} - {self.prescription_date}"


class Medicine(models.Model):
    """Medicine Model"""
    prescription = models.ForeignKey(Prescription, on_delete=models.CASCADE, related_name='medicines')
    name = models.CharField(max_length=200)
    dosage = models.CharField(max_length=100, help_text="e.g., 10mg, 500mg")
    frequency = models.CharField(max_length=100, help_text="e.g., Twice daily, Three times daily")
    duration_days = models.PositiveIntegerField()
    route = models.CharField(max_length=50, default='Oral', help_text="e.g., Oral, IV, IM")
    instructions = models.TextField(blank=True, null=True)
    start_date = models.DateField()
    end_date = models.DateField()
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'medicines'
        ordering = ['start_date']
    
    def __str__(self):
        return f"{self.name} - {self.dosage}"


class MedicineReminder(models.Model):
    """Medicine Reminder Schedule for Patients"""
    
    class Status(models.TextChoices):
        PENDING = 'PENDING', 'Pending'
        TAKEN = 'TAKEN', 'Taken'
        MISSED = 'MISSED', 'Missed'
        SKIPPED = 'SKIPPED', 'Skipped'
    
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='medicine_reminders')
    medicine = models.ForeignKey(Medicine, on_delete=models.CASCADE, related_name='reminders')
    scheduled_time = models.TimeField()
    reminder_date = models.DateField()
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PENDING)
    taken_at = models.DateTimeField(blank=True, null=True)
    reminder_sent = models.BooleanField(default=False)
    sms_sent = models.BooleanField(default=False)
    whatsapp_sent = models.BooleanField(default=False)
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'medicine_reminders'
        ordering = ['reminder_date', 'scheduled_time']
    
    def __str__(self):
        return f"{self.medicine.name} for {self.patient.user.get_full_name()} at {self.scheduled_time}"


class Treatment(models.Model):
    """Treatment/Procedure Model"""
    
    class Status(models.TextChoices):
        PLANNED = 'PLANNED', 'Planned'
        IN_PROGRESS = 'IN_PROGRESS', 'In Progress'
        COMPLETED = 'COMPLETED', 'Completed'
        CANCELLED = 'CANCELLED', 'Cancelled'
    
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='treatments')
    doctor = models.ForeignKey(StaffMember, on_delete=models.CASCADE, related_name='treatments')
    treatment_name = models.CharField(max_length=200)
    description = models.TextField()
    start_date = models.DateField()
    end_date = models.DateField(blank=True, null=True)
    status = models.CharField(max_length=20, choices=Status.choices, default=Status.PLANNED)
    progress_percentage = models.PositiveIntegerField(default=0, help_text="0-100")
    notes = models.TextField(blank=True, null=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    class Meta:
        db_table = 'treatments'
        ordering = ['-start_date']
    
    def __str__(self):
        return f"{self.treatment_name} - {self.patient.user.get_full_name()}"


class TreatmentUpdate(models.Model):
    """Treatment progress updates"""
    treatment = models.ForeignKey(Treatment, on_delete=models.CASCADE, related_name='updates')
    updated_by = models.ForeignKey(User, on_delete=models.SET_NULL, null=True)
    update_text = models.TextField()
    progress_percentage = models.PositiveIntegerField(help_text="0-100")
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'treatment_updates'
        ordering = ['-created_at']
    
    def __str__(self):
        return f"Update for {self.treatment.treatment_name} - {self.created_at.strftime('%Y-%m-%d')}"


class MedicalHistory(models.Model):
    """Patient Medical History"""
    patient = models.ForeignKey(Patient, on_delete=models.CASCADE, related_name='medical_history')
    condition = models.CharField(max_length=200)
    diagnosed_date = models.DateField()
    description = models.TextField()
    doctor = models.ForeignKey(StaffMember, on_delete=models.SET_NULL, null=True, blank=True)
    status = models.CharField(max_length=50, default='Ongoing')
    created_at = models.DateTimeField(auto_now_add=True)
    
    class Meta:
        db_table = 'medical_history'
        ordering = ['-diagnosed_date']
        verbose_name_plural = 'Medical histories'
    
    def __str__(self):
        return f"{self.patient.user.get_full_name()} - {self.condition}"
