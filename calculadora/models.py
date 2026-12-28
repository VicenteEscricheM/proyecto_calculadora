from django.db import models

from django.urls import reverse
from django.db.models import UniqueConstraint


# Create your models here.

#TODO: Esto posiblemente haya que cargárselo
class Calculadora(models.Model):

    #campos
    campoResultado = models.IntegerField(max_length=20, verbose_name="Output")

    #métodos
    def get_absolute_url(self):
        return reverse()