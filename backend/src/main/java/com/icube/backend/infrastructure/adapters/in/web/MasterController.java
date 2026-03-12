package com.icube.backend.infrastructure.adapters.in.web;

import com.icube.backend.domain.model.MasterType;
import com.icube.backend.domain.model.MasterValue;
import com.icube.backend.domain.port.in.MasterTypeUseCase;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/maestros")
@RequiredArgsConstructor
@Tag(name = "Maestros", description = "Gestión de datos maestros centralizados")
@SecurityRequirement(name = "bearerAuth")
public class MasterController {

    private final MasterTypeUseCase masterUseCase;

    @GetMapping("/tipos")
    @Operation(summary = "Listar tipos de maestros")
    public ResponseEntity<List<TypeResponse>> getTypes() {
        return ResponseEntity.ok(masterUseCase.findAllTypes().stream()
                .map(this::toTypeResponse).collect(Collectors.toList()));
    }

    @PostMapping("/tipos")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Crear tipo de maestro")
    public ResponseEntity<TypeResponse> createType(@Valid @RequestBody TypeRequest req) {
        MasterType type = MasterType.builder()
                .code(req.getCode()).name(req.getName())
                .description(req.getDescription()).build();
        return ResponseEntity.status(HttpStatus.CREATED).body(toTypeResponse(masterUseCase.createType(type)));
    }

    @GetMapping("/tipos/{typeId}/valores")
    @Operation(summary = "Listar valores de un tipo maestro")
    public ResponseEntity<List<ValueResponse>> getValues(@PathVariable Long typeId) {
        return ResponseEntity.ok(masterUseCase.findValuesByTypeId(typeId).stream()
                .map(this::toValueResponse).collect(Collectors.toList()));
    }

    @GetMapping("/tipos/codigo/{code}/valores")
    @Operation(summary = "Listar valores por código de tipo maestro")
    public ResponseEntity<List<ValueResponse>> getValuesByCode(@PathVariable String code) {
        return ResponseEntity.ok(masterUseCase.findValuesByTypeCode(code).stream()
                .map(this::toValueResponse).collect(Collectors.toList()));
    }

    @PostMapping("/tipos/{typeId}/valores")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Agregar valor a tipo maestro")
    public ResponseEntity<ValueResponse> createValue(
            @PathVariable Long typeId,
            @Valid @RequestBody ValueRequest req) {
        MasterValue value = MasterValue.builder()
                .code(req.getCode()).value(req.getValue())
                .extraData(req.getExtraData()).build();
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(toValueResponse(masterUseCase.createValue(typeId, value)));
    }

    @DeleteMapping("/valores/{valueId}")
    @Operation(summary = "Eliminar valor maestro")
    public ResponseEntity<Void> deleteValue(@PathVariable Long valueId) {
        masterUseCase.deleteValue(valueId);
        return ResponseEntity.noContent().build();
    }

    private TypeResponse toTypeResponse(MasterType t) {
        return TypeResponse.builder()
                .id(t.getId()).code(t.getCode())
                .name(t.getName()).description(t.getDescription())
                .isActive(t.isActive()).build();
    }

    private ValueResponse toValueResponse(MasterValue v) {
        return ValueResponse.builder()
                .id(v.getId()).masterTypeId(v.getMasterTypeId())
                .code(v.getCode()).value(v.getValue())
                .extraData(v.getExtraData()).isActive(v.isActive()).build();
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class TypeRequest {
        @NotBlank private String code;
        @NotBlank private String name;
        private String description;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class TypeResponse {
        private Long id;
        private String code;
        private String name;
        private String description;
        private boolean isActive;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ValueRequest {
        private String code;
        @NotBlank private String value;
        private String extraData;
    }

    @Data @Builder @NoArgsConstructor @AllArgsConstructor
    public static class ValueResponse {
        private Long id;
        private Long masterTypeId;
        private String code;
        private String value;
        private String extraData;
        private boolean isActive;
    }
}
